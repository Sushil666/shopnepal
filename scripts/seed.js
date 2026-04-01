const axios = require('axios');

const API_URL = 'http://localhost:3000/api/seed';

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    console.log(`📡 Calling ${API_URL}`);
    
    const response = await axios.post(API_URL);
    
    console.log('✅ Database seeded successfully!');
    
    // Verify products were created
    console.log('\n🔍 Verifying data...');
    const productsResponse = await axios.get('http://localhost:3000/api/products');
    console.log(`✓ Products in database: ${productsResponse.data.products?.length || 0}`);
    
    console.log('\n📋 Test Credentials:');
    console.log('─'.repeat(50));
    console.log('Admin Account:');
    console.log('  Email: admin@shopnepal.com');
    console.log('  Password: Admin@123');
    console.log('');
    console.log('Vendor Accounts:');
    console.log('  Email: vendor1@shopnepal.com');
    console.log('  Password: Vendor@123');
    console.log('');
    console.log('  Email: vendor2@shopnepal.com');
    console.log('  Password: Vendor@123');
    console.log('');
    console.log('  Email: vendor3@shopnepal.com');
    console.log('  Password: Vendor@123');
    console.log('');
    console.log('Customer Accounts:');
    console.log('  Email: customer1@shopnepal.com');
    console.log('  Password: Customer@123');
    console.log('');
    console.log('  Email: customer2@shopnepal.com');
    console.log('  Password: Customer@123');
    console.log('');
    console.log('  Email: customer3@shopnepal.com');
    console.log('  Password: Customer@123');
    console.log('');
    console.log('  Email: customer4@shopnepal.com');
    console.log('  Password: Customer@123');
    console.log('');
    console.log('  Email: customer5@shopnepal.com');
    console.log('  Password: Customer@123');
    console.log('─'.repeat(50));
    
    process.exit(0);
  } catch (error) {
    if (error.response) {
      console.error('❌ Seeding failed:', error.response.data);
    } else if (error.code === 'ECONNREFUSED') {
      console.error('❌ Connection refused. Make sure the development server is running:');
      console.error('   Run: npm run dev');
    } else {
      console.error('❌ Error:', error.message);
    }
    process.exit(1);
  }
}

seedDatabase();
