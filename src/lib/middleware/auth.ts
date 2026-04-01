import { NextRequest } from 'next/server';
import { verifyToken, TokenPayload } from '@/lib/auth/jwt';

export async function authMiddleware(request: NextRequest): Promise<TokenPayload | null> {
  try {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.slice(7);
    const payload = verifyToken(token);

    if (!payload) {
      return null;
    }

    return payload;
  } catch (error) {
    return null;
  }
}

export function requireRole(...roles: string[]) {
  return (payload: TokenPayload | null) => {
    return payload && roles.includes(payload.role);
  };
}
