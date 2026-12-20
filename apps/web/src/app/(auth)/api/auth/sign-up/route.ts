import { NextResponse } from "next/server";

// Адрес бэка из apps/web/.env.local (виден только на сервере Next)
const API_URL = process.env.API_URL ?? "http://localhost:3001";

export async function POST(request: Request) {
  const body = await request.json();

  // Бэк принимает только email и password (SignUpDto),
  // любые другие поля он отклонит, поэтому берём только эти два.
  const res = await fetch(`${API_URL}/auth/sign-up`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: body.email, password: body.password }),
  });

  // Ответ бэка (202 при успехе, 409 если email занят, 400 при ошибке
  // проверки) отдаём странице как есть
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
