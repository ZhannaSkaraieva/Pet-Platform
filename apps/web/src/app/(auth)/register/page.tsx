"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { PawPrint, Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query"; // ➕ ДОБАВЛЕНО: импорт useMutation

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // ➕ ДОБАВЛЕНО: мутация регистрации.
  // useMutation описывает ДЕЙСТВИЕ (отправку данных на сервер).
  // Он сам отслеживает состояния: signUp.isPending (идёт запрос),
  // signUp.error (ошибка), signUp.isSuccess (успех), signUp.data (ответ).
  const signUp = useMutation({
    // mutationFn: функция, которая отправляет запрос.
    // Если она выбрасывает ошибку (throw), useMutation переходит в состояние error.
    mutationFn: async (values: { email: string; password: string }) => {
      // Отправляем запрос на наш Next (серверный обработчик), а он перешлёт бэку
      const res = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json().catch(() => ({}));

      // res.ok равно false для кодов ошибок (400, 409 и т.д.)
      if (!res.ok) {
        // Бэк может прислать message строкой или списком строк
        const message = Array.isArray(data.message)
          ? data.message.join(". ")
          : data.message;
        throw new Error(message ?? "Something went wrong. Please try again.");
      }

      // При успехе бэк отвечает: { message, email, expiresAt }
      return data as { message: string; email: string; expiresAt: string };
    },
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    signUp.mutate({
      email: String(data.get("email")),
      password: String(data.get("password")),
    });
  }

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-[#fcf8f9] md:grid-cols-2 xl:grid-cols-[1fr_1.1fr]">
      {/* LEFT SIDE — REGISTER FORM */}
      <section className="flex min-h-dvh flex-col px-6 py-8 sm:px-10 lg:px-16">
        {/* LOGO */}
        <Link href="/" className="inline-flex w-fit items-center gap-2">
          <PawPrint size={30} className="text-[#334f2b]" />
          <span className="text-2xl font-bold tracking-tight text-on-surface">
            TailWag
          </span>
        </Link>

        {/* FORM BLOCK */}
        <div className="flex flex-1 items-center py-10">
          <div className="mx-auto w-full max-w-md">
            {/* HEADING */}
            <div className="mb-9">
              <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                Create account
              </h1>
              <p className="text-sm leading-6 text-gray-500">
                Sign up to start your pet's journey.
              </p>
            </div>

            {/* ➕ ДОБАВЛЕНО: сообщение об успехе. Показывается вместо формы,
                когда бэк принял регистрацию. */}
            {signUp.isSuccess && (
              <div role="status" className="rounded-xl bg-[#334f2b]/10 p-5">
                <h2 className="mb-2 font-semibold text-[#334f2b]">
                  Check your email
                </h2>
                <p className="text-sm leading-6 text-gray-600">
                  We sent a verification link to{" "}
                  <span className="font-medium text-on-surface">
                    {signUp.data.email}
                  </span>
                  . Open it to confirm your address.
                </p>
              </div>
            )}

            {/* FORM */}
            <form
              /* ✏️ ИЗМЕНЕНО: форма скрывается после успешной регистрации */
              className={`space-y-5 ${signUp.isSuccess ? "hidden" : ""}`}
              onSubmit={handleSubmit}
            >
              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-on-surface"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none transition focus:border-[#334f2b] focus:ring-2 focus:ring-[#334f2b]/10"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-on-surface"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className="w-full rounded-xl border border-outline-variant bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#334f2b] focus:ring-2 focus:ring-[#334f2b]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#334f2b]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <p role="alert" className="text-sm text-error">
                  {error}
                </p>
              )}

              {/* ➕ ДОБАВЛЕНО: ошибка от сервера (например, "Email already registered") */}
              {signUp.error && (
                <p role="alert" className="text-sm text-error">
                  {signUp.error.message}
                </p>
              )}

              {/* TERMS */}
              <label className="flex cursor-pointer items-start gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  name="terms"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#334f2b]"
                />
                <span>
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-[#334f2b] hover:underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-[#334f2b] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                /* ➕ ДОБАВЛЕНО: кнопка блокируется, пока идёт запрос */
                disabled={signUp.isPending}
                /* ✏️ ИЗМЕНЕНО: в конец className добавлены disabled:... */
                className="w-full rounded-xl bg-[#334f2b] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4a6741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334f2b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {/* ✏️ ИЗМЕНЕНО: текст меняется на время запроса */}
                {signUp.isPending ? "Creating account..." : "Create account"}
              </button>
            </form>

            {/* LOGIN LINK */}
            <p className="mt-8 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#334f2b] hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-400">© 2026 TailWag</p>
      </section>

      {/* RIGHT SIDE — DOG IMAGE (только планшет и ноутбук) */}
      <section className="relative hidden min-h-dvh md:block">
        <div className="absolute inset-3 overflow-hidden rounded-3xl lg:inset-4">
          <Image
            src="/images/running-dog.png"
            alt="Happy golden retriever running through a green meadow"
            fill
            priority
            sizes="(min-width: 1280px) 55vw, 50vw"
            className="object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

          {/* FLOATING TEXT CARD */}
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md lg:bottom-8 lg:left-8 lg:right-8 lg:p-7">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80">
              Join the pack
            </p>
            <h2 className="text-xl font-semibold leading-tight lg:text-3xl">
              Start your pet's story today.
            </h2>
            <p className="mt-3 hidden max-w-md text-sm leading-6 text-white/85 lg:block">
              Create a profile, track health records and share every adventure
              with people who love animals as much as you do.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
