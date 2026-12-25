import { NextResponse } from 'next/server';

const API_URL = process.env.API_URL ?? 'http://localhost:3001';

export async function POST(request: Request) {
  const body = await request.json();

  // Бэк принимает только token (VerifyTokenDto)
  const res = await fetch(`${API_URL}/auth/email/verify-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: body.token }),
  });

  // При успехе бэк отвечает { email, isVerified: true },
  // при неверной или просроченной ссылке 400 "Invalid or expired link"
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
