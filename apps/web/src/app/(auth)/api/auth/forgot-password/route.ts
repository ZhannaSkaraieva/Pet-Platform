import { NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

export async function POST(request: Request) {
  const body = await request.json();

  // Бэк принимает только email (EmailDto)
  const res = await fetch(`${API_URL}/auth/password/forgot`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: body.email }),
  });

  // При успехе бэк отвечает 202 с ПУСТЫМ телом (ничего не возвращает),
  // поэтому data будет пустым объектом {}.
  // При неверном email (не прошла проверка EmailDto) бэк отвечает 400
  // с полем message.
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
