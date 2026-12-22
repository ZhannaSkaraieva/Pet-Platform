import { NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:3001";

export async function POST(request: Request) {
  try {
    console.log("[SIGN-UP] API_URL:", API_URL);

    const body = await request.json();

    console.log("[SIGN-UP] Request received");

    const res = await fetch(`${API_URL}/auth/sign-up`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: body.email,
        password: body.password,
      }),
    });

    console.log("[SIGN-UP] Backend status:", res.status);

    const responseText = await res.text();

    console.log("[SIGN-UP] Backend response:", responseText);

    let data: unknown = {};

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = { message: responseText };
    }

    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("[SIGN-UP] Route Handler error:", error);

    return NextResponse.json(
      {
        message: "Registration request failed",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
