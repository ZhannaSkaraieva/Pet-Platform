import { NextResponse } from 'next/server';

const API_URL = process.env.API_URL ?? 'http://localhost:3001';

export async function POST(request: Request) {
  try {
    const { token } = await request.json();
    // Бэк принимает только token (VerifyTokenDto)
    const res = await fetch(`${API_URL}/auth/email/verify-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
      cache: 'no-store',
    });

    // Читаем как текст: ответ может быть пустым или не в формате JSON
    const text = await res.text();
    let data: Record<string, unknown> = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      // не JSON, исходный текст попадёт в лог ниже
    }

    if (!res.ok) {
      console.error(
        '[VERIFY-EMAIL] API error:',
        res.status,
        text.slice(0, 500),
      );
      const reason = data.message ?? (text.slice(0, 200) || 'empty response');
      return NextResponse.json(
        { message: `API ${res.status}: ${String(reason)}` },
        { status: res.status },
      );
    }

    console.log('[VERIFY-EMAIL] success:', res.status);
    return NextResponse.json(data);
  } catch (error) {
    console.error('[VERIFY-EMAIL] request failed:', error);
    const reason = error instanceof Error ? error.message : 'unknown error';
    return NextResponse.json(
      { message: `Request failed: ${reason}` },
      { status: 502 },
    );
  }
}
