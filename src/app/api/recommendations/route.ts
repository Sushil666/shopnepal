import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db/connection";
import {
  UserPreference,
  Product,
  BrowsingHistory,
  Order,
  User,
  Store,
} from "@/lib/models";
import { authMiddleware } from "@/lib/middleware/auth";
import mongoose from "mongoose";

// ==================== HELPER FUNCTIONS ====================

/**
 * Calculate cosine similarity between two vectors
 * Also known as direction cosines in multi-dimensional space
 */
function cosineSimilarity(vectorA: number[], vectorB: number[]): number {
  if (vectorA.length !== vectorB.length || vectorA.length === 0) {
    return 0;
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];
    magnitudeA += vectorA[i] * vectorA[i];
    magnitudeB += vectorB[i] * vectorB[i];
  }

  magnitudeA = Math.sqrt(magnitudeA);
  magnitudeB = Math.sqrt(magnitudeB);

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return dotProduct / (magnitudeA * magnitudeB);
}

/**
 * Create user-product interaction matrix with normalized vectors
 */
async function buildUserProductMatrix() {
  // Get all customers
  const customers = await User.find({ role: "customer" }).select("_id");

  // Get all active products
  const products = await Product.find({ active: true }).select("_id");

  // Get all orders
  const orders = await Order.find()
    .populate("customer", "_id")
    .populate("items.product", "_id");

  // Create mapping for user indices and product indices
  const userIndexMap = new Map<string, number>();
  const productIndexMap = new Map<string, number>();

  customers.forEach((user, idx) => {
    userIndexMap.set(user._id.toString(), idx);
  });

  products.forEach((product, idx) => {
    productIndexMap.set(product._id.toString(), idx);
  });

  const numUsers = customers.length;
  const numProducts = products.length;

  // Initialize interaction matrix (users x products)
  const interactionMatrix: number[][] = Array(numUsers)
    .fill(null)
    .map(() => Array(numProducts).fill(0));

  // Fill interaction matrix with purchase frequencies and ratings
  for (const order of orders) {
    const userId = order.customer._id.toString();
    const userIdx = userIndexMap.get(userId);

    if (userIdx !== undefined) {
      for (const item of order.items) {
        const productId = item.product._id.toString();
        const productIdx = productIndexMap.get(productId);

        if (productIdx !== undefined) {
          // Weight: purchase count + rating influence
          const weight = 1 + (item.rating || 0) / 5;
          interactionMatrix[userIdx][productIdx] += weight;
        }
      }
    }
  }

  // Normalize rows (user vectors) to unit vectors for direction cosines
  const normalizedMatrix = interactionMatrix.map((row) => {
    const magnitude = Math.sqrt(row.reduce((sum, val) => sum + val * val, 0));
    if (magnitude === 0) return row;
    return row.map((val) => val / magnitude);
  });

  return {
    interactionMatrix: normalizedMatrix,
    userIndexMap,
    productIndexMap,
    products,
    customers,
  };
}

/**
 * Build product feature vectors for content-based filtering using TF-IDF and direction cosines
 */
async function buildProductFeatureVectors() {
  const products = await Product.find({ active: true })
    .populate("vendor", "firstName lastName")
    .populate("store", "name");

  // Extract all unique categories and tags
  const allCategories = [
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];
  const allTags = [...new Set(products.flatMap((p) => p.tags || []))];

  // Create feature space dimensions
  const featureNames = [
    "price_range", // Will be encoded
    "rating",
    "purchase_count",
    ...allCategories.map((cat) => `category_${cat}`),
    ...allTags.map((tag) => `tag_${tag}`),
  ];

  const productVectors: Map<string, number[]> = new Map();

  // Calculate price statistics for normalization
  const prices = products.map((p) => p.price).filter((p) => p > 0);
  const maxPrice = Math.max(...prices);
  const minPrice = Math.min(...prices);

  for (const product of products) {
    const vector: number[] = [];

    // 1. Price feature (normalized to 0-1 range)
    const normalizedPrice =
      maxPrice > minPrice
        ? (product.price - minPrice) / (maxPrice - minPrice)
        : 0.5;
    vector.push(normalizedPrice);

    // 2. Rating feature (normalized)
    vector.push((product.rating || 0) / 5);

    // 3. Purchase count feature (normalized with log scaling)
    const maxPurchases = Math.max(...products.map((p) => p.purchases || 0));
    const normalizedPurchases =
      maxPurchases > 0
        ? Math.log1p(product.purchases || 0) / Math.log1p(maxPurchases)
        : 0;
    vector.push(normalizedPurchases);

    // 4. Category features (one-hot encoding)
    allCategories.forEach((category) => {
      vector.push(product.category === category ? 1 : 0);
    });

    // 5. Tag features
    const productTags = new Set(product.tags || []);
    allTags.forEach((tag) => {
      vector.push(productTags.has(tag) ? 1 : 0);
    });

    // Normalize the feature vector to unit vector (direction cosines)
    const magnitude = Math.sqrt(
      vector.reduce((sum, val) => sum + val * val, 0),
    );
    const normalizedVector =
      magnitude > 0 ? vector.map((val) => val / magnitude) : vector;

    productVectors.set(product._id.toString(), normalizedVector);
  }

  return {
    productVectors,
    featureNames,
    products,
  };
}

/**
 * Build user preference vector from browsing history and preferences
 */
async function buildUserPreferenceVector(userId: string) {
  const userObjectId = new mongoose.Types.ObjectId(userId);

  // Get user preferences
  const preference = await UserPreference.findOne({ customer: userObjectId });

  // Get browsing history (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const browsingHistory = await BrowsingHistory.find({
    customer: userObjectId,
    viewedAt: { $gte: thirtyDaysAgo },
  }).populate("product", "_id category tags price rating");

  // Get all products for feature space
  const allProducts = await Product.find({ active: true });
  const allCategories = [
    ...new Set(allProducts.map((p) => p.category).filter(Boolean)),
  ];
  const allTags = [...new Set(allProducts.flatMap((p) => p.tags || []))];

  // Initialize user preference vector
  const userVector: number[] = [];

  // 1. Price preference (average of viewed product prices)
  const viewedPrices = browsingHistory
    .map((h) => h.product?.price)
    .filter((p) => p && p > 0);

  const avgPrice =
    viewedPrices.length > 0
      ? viewedPrices.reduce((a, b) => a + b, 0) / viewedPrices.length
      : 0;

  const allPrices = allProducts.map((p) => p.price).filter((p) => p > 0);
  const maxPrice = Math.max(...allPrices);
  const minPrice = Math.min(...allPrices);
  const normalizedAvgPrice =
    maxPrice > minPrice ? (avgPrice - minPrice) / (maxPrice - minPrice) : 0.5;
  userVector.push(normalizedAvgPrice);

  // 2. Rating preference (average rating of viewed products)
  const viewedRatings = browsingHistory
    .map((h) => h.product?.rating)
    .filter((r) => r && r > 0);

  const avgRating =
    viewedRatings.length > 0
      ? viewedRatings.reduce((a, b) => a + b, 0) / viewedRatings.length
      : 3;
  userVector.push(avgRating / 5);

  // 3. Purchase count preference (average purchases of viewed products)
  const viewedPurchases = browsingHistory
    .map((h) => h.product?.purchases)
    .filter((p) => p !== undefined);

  const avgPurchases =
    viewedPurchases.length > 0
      ? viewedPurchases.reduce((a, b) => a + b, 0) / viewedPurchases.length
      : 0;

  const maxPurchases = Math.max(...allProducts.map((p) => p.purchases || 0));
  const normalizedAvgPurchases =
    maxPurchases > 0 ? Math.log1p(avgPurchases) / Math.log1p(maxPurchases) : 0;
  userVector.push(normalizedAvgPurchases);

  // 4. Category preferences (weighted by frequency in browsing history)
  const categoryCounts = new Map<string, number>();
  browsingHistory.forEach((history) => {
    const category = history.product?.category;
    if (category) {
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    }
  });

  // Also add preferences from UserPreference model
  if (preference?.preferredCategories) {
    preference.preferredCategories.forEach((category: string) => {
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 2);
    });
  }

  const maxCategoryCount = Math.max(...Array.from(categoryCounts.values()), 1);

  allCategories.forEach((category) => {
    const weight = (categoryCounts.get(category) || 0) / maxCategoryCount;
    userVector.push(weight);
  });

  // 5. Tag preferences (weighted by frequency)
  const tagCounts = new Map<string, number>();
  browsingHistory.forEach((history) => {
    const tags = history.product?.tags || [];
    tags.forEach((tag: string) => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
  });

  const maxTagCount = Math.max(...Array.from(tagCounts.values()), 1);

  allTags.forEach((tag) => {
    const weight = (tagCounts.get(tag) || 0) / maxTagCount;
    userVector.push(weight);
  });

  // Normalize user vector to unit vector (direction cosines)
  const magnitude = Math.sqrt(
    userVector.reduce((sum, val) => sum + val * val, 0),
  );
  const normalizedVector =
    magnitude > 0 ? userVector.map((val) => val / magnitude) : userVector;

  return {
    userVector: normalizedVector,
    featureDimensions: userVector.length,
  };
}

// ==================== RECOMMENDATION ALGORITHMS ====================

/**
 * Collaborative Filtering using direction cosines (cosine similarity)
 * Finds users with similar purchase patterns based on the angle between their vectors
 */
async function collaborativeFilteringWithCosine(
  userId: string,
  limit: number = 5,
) {
  try {
    const userObjectId = new mongoose.Types.ObjectId(userId);

    // Build user-product interaction matrix
    const { interactionMatrix, userIndexMap, productIndexMap, products } =
      await buildUserProductMatrix();

    // Find current user's index
    const currentUserIdx = userIndexMap.get(userId);
    if (
      currentUserIdx === undefined ||
      interactionMatrix[currentUserIdx].every((v) => v === 0)
    ) {
      // User has no purchase history, fallback to popular products
      const popularProducts = await Product.find({ active: true })
        .populate("vendor", "firstName lastName")
        .populate("store", "name")
        .sort({ rating: -1, purchases: -1 })
        .limit(limit);
      return popularProducts;
    }

    const currentUserVector = interactionMatrix[currentUserIdx];

    // Calculate cosine similarity with all other users
    const similarities: Array<{ userId: string; similarity: number }> = [];

    for (const [userIdStr, userIdx] of userIndexMap.entries()) {
      if (userIdStr !== userId) {
        const otherUserVector = interactionMatrix[userIdx];
        const similarity = cosineSimilarity(currentUserVector, otherUserVector);

        if (similarity > 0) {
          similarities.push({ userId: userIdStr, similarity });
        }
      }
    }

    // Sort by similarity (highest first)
    similarities.sort((a, b) => b.similarity - a.similarity);

    // Get top 10 similar users
    const topSimilarUsers = similarities.slice(0, 10);

    if (topSimilarUsers.length === 0) {
      const popularProducts = await Product.find({ active: true })
        .populate("vendor", "firstName lastName")
        .populate("store", "name")
        .sort({ rating: -1, purchases: -1 })
        .limit(limit);
      return popularProducts;
    }

    // Get products purchased by similar users, weighted by similarity score
    const productScores = new Map<string, number>();

    // Get all orders from similar users
    const similarUserIds = topSimilarUsers.map(
      (u) => new mongoose.Types.ObjectId(u.userId),
    );
    const similarUserOrders = await Order.find({
      customer: { $in: similarUserIds },
    }).populate("items.product", "_id");

    // Calculate weighted product scores
    for (const order of similarUserOrders) {
      const orderUserId = order.customer.toString();
      const similarUser = topSimilarUsers.find((u) => u.userId === orderUserId);
      const weight = similarUser ? similarUser.similarity : 0;

      if (order.items && Array.isArray(order.items)) {
        for (const item of order.items) {
          const productId = item.product?._id?.toString();
          if (productId) {
            // Check if current user hasn't purchased this product
            const currentUserHasProduct = await Order.exists({
              customer: userObjectId,
              "items.product": new mongoose.Types.ObjectId(productId),
            });

            if (!currentUserHasProduct) {
              const currentScore = productScores.get(productId) || 0;
              productScores.set(productId, currentScore + weight);
            }
          }
        }
      }
    }

    // Get top products by weighted score
    const recommendedProductIds = Array.from(productScores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id]) => new mongoose.Types.ObjectId(id));

    // Fetch full product details
    const recommendations = await Product.find({
      _id: { $in: recommendedProductIds },
    })
      .populate("vendor", "firstName lastName")
      .populate("store", "name")
      .sort({ rating: -1, purchases: -1 });

    return recommendations;
  } catch (error) {
    console.error("Collaborative filtering with cosine error:", error);
    return [];
  }
}

/**
 * Content-Based Filtering using direction cosines
 * Compares user preference vector with product feature vectors
 */
async function contentBasedFilteringWithCosine(
  userId: string,
  limit: number = 5,
) {
  try {
    // Build user preference vector
    const { userVector } = await buildUserPreferenceVector(userId);

    // Build product feature vectors
    const { productVectors, products } = await buildProductFeatureVectors();

    // Calculate cosine similarity between user vector and each product
    const similarities: Array<{ product: any; similarity: number }> = [];

    for (const product of products) {
      const productVector = productVectors.get(product._id.toString());

      if (productVector) {
        const similarity = cosineSimilarity(userVector, productVector);

        // Only include if similarity > 0 and product hasn't been purchased/viewed
        const userObjectId = new mongoose.Types.ObjectId(userId);
        const hasPurchased = await Order.exists({
          customer: userObjectId,
          "items.product": product._id,
        });

        const hasViewed = await UserPreference.exists({
          customer: userObjectId,
          viewedProducts: product._id,
        });

        if (!hasPurchased && !hasViewed && similarity > 0) {
          similarities.push({ product, similarity });
        }
      }
    }

    // Sort by similarity (highest first) - direction cosines close to 1 means small angle
    similarities.sort((a, b) => b.similarity - a.similarity);

    // Return top recommendations
    const recommendations = similarities
      .slice(0, limit)
      .map((item) => item.product);

    // If no recommendations found, return popular products
    if (recommendations.length === 0) {
      const popularProducts = await Product.find({ active: true })
        .populate("vendor", "firstName lastName")
        .populate("store", "name")
        .sort({ rating: -1, purchases: -1 })
        .limit(limit);
      return popularProducts;
    }

    return recommendations;
  } catch (error) {
    console.error("Content-based filtering with cosine error:", error);
    return [];
  }
}

/**
 * Hybrid filtering combining both approaches with weighted scores
 */
async function hybridFilteringWithCosine(userId: string, limit: number = 10) {
  try {
    // Get recommendations from both algorithms
    const collaborativeResults = await collaborativeFilteringWithCosine(
      userId,
      limit,
    );
    const contentResults = await contentBasedFilteringWithCosine(userId, limit);

    // Create a map to combine and weight recommendations
    const productScoreMap = new Map<
      string,
      { product: any; score: number; sources: string[] }
    >();

    // Weight collaborative results (higher weight for collaborative)
    collaborativeResults.forEach((product: any, index: number) => {
      const productId = product._id.toString();
      const score = 1 - index / collaborativeResults.length; // Normalized rank-based score
      productScoreMap.set(productId, {
        product,
        score: score * 0.6, // 60% weight for collaborative
        sources: ["collaborative"],
      });
    });

    // Add content-based results with weight
    contentResults.forEach((product: any, index: number) => {
      const productId = product._id.toString();
      const score = 1 - index / contentResults.length; // Normalized rank-based score

      if (productScoreMap.has(productId)) {
        const existing = productScoreMap.get(productId)!;
        existing.score += score * 0.4; // 40% weight for content-based
        existing.sources.push("content");
      } else {
        productScoreMap.set(productId, {
          product,
          score: score * 0.4,
          sources: ["content"],
        });
      }
    });

    // Convert to array and sort by combined score
    const combinedRecommendations = Array.from(productScoreMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.product);

    return combinedRecommendations;
  } catch (error) {
    console.error("Hybrid filtering error:", error);
    return [];
  }
}

// ==================== API ENDPOINT ====================

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);

    if (!payload || payload.role !== "customer") {
      return NextResponse.json(
        { error: "Unauthorized. Customers only." },
        { status: 403 },
      );
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "hybrid";
    const limit = parseInt(searchParams.get("limit") || "5");

    let recommendations = [];
    let metadata = {};

    if (type === "collaborative") {
      recommendations = await collaborativeFilteringWithCosine(
        payload.userId,
        limit,
      );
      metadata = {
        algorithm: "collaborative_filtering",
        similarity_metric: "cosine_similarity",
      };
    } else if (type === "content") {
      recommendations = await contentBasedFilteringWithCosine(
        payload.userId,
        limit,
      );
      metadata = {
        algorithm: "content_based_filtering",
        similarity_metric: "cosine_similarity",
      };
    } else {
      recommendations = await hybridFilteringWithCosine(payload.userId, limit);
      metadata = {
        algorithm: "hybrid_filtering",
        similarity_metric: "cosine_similarity",
      };
    }

    return NextResponse.json(
      {
        recommendations,
        metadata,
        count: recommendations.length,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Recommendations error:", error);
    return NextResponse.json(
      { error: "Failed to get recommendations" },
      { status: 500 },
    );
  }
}
