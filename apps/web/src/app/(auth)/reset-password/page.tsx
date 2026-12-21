"use client";

import { Suspense, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  PawPrint,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  LinkIcon,
} from "lucide-react";

function ResetPasswordContent() {
  // Токен лежит в адресе страницы: /reset-password?token=...
  // useSearchParams читает параметры из адресной строки.
  const token = useSearchParams().get("token");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(""); // текст ошибки под формой
  const [loading, setLoading] = useState(false); // true, пока идёт запрос
  const [done, setDone] = useState(false); // true, когда пароль изменён

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // Не даём браузеру перезагрузить страницу при отправке формы
    e.preventDefault();

    // Достаём значения из полей формы по атрибутам name
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    const confirmPassword = String(form.get("confirmPassword"));

    // Проверка в браузере: пароли должны совпадать.
    // Поле confirmPassword бэку НЕ отправляем, оно нужно только здесь.
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Отправляем запрос на наш Next, он перешлёт его бэку
      const res = await fetch("/api/auth/password/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      // res.ok равно false для кодов ошибок (400, 401 и т.д.)
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));

        // Бэк может вернуть message строкой или списком строк
        // (список бывает при ошибках проверки пароля)
        const message = Array.isArray(data.message)
          ? data.message.join(". ")
          : data.message;

        setError(message ?? "Something went wrong. Please try again.");
        return;
      }

      // Всё хорошо: показываем экран «Password updated»
      setDone(true);
    } catch {
      // Сюда попадаем, если запрос вообще не дошёл
      setError("Cannot reach the server. Please try again.");
    } finally {
      // Выполняется всегда: убираем состояние загрузки
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-[#fcf8f9] md:grid-cols-2 xl:grid-cols-[1fr_1.1fr]">
      {/* LEFT SIDE — FORM */}
      <section className="flex min-h-dvh flex-col px-6 py-8 sm:px-10 lg:px-16">
        {/* LOGO */}
        <Link href="/" className="inline-flex w-fit items-center gap-2">
          <PawPrint size={30} className="text-[#334f2b]" />
          <span className="text-2xl font-bold tracking-tight text-on-surface">
            TailWag
          </span>
        </Link>

        {/* CONTENT BLOCK */}
        <div className="flex flex-1 items-center py-10">
          <div className="mx-auto w-full max-w-md">
            {!token ? (
              /* НЕТ ТОКЕНА В АДРЕСЕ */
              <div className="text-center md:text-left">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#904d00]/10 text-[#904d00] md:mx-0">
                  <LinkIcon size={26} />
                </div>
                <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                  Invalid reset link
                </h1>
                <p className="mb-8 text-sm leading-6 text-gray-500">
                  This link is missing or incomplete. Request a new password
                  reset email and try again.
                </p>
                <Link
                  href="/forgot-password"
                  className="block w-full rounded-xl bg-[#334f2b] px-4 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#4a6741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334f2b]"
                >
                  Request a new link
                </Link>
              </div>
            ) : done ? (
              /* ПАРОЛЬ ИЗМЕНЁН */
              <div className="text-center md:text-left">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#334f2b]/10 text-[#334f2b] md:mx-0">
                  <CheckCircle2 size={28} />
                </div>
                <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                  Password updated
                </h1>
                <p className="mb-8 text-sm leading-6 text-gray-500">
                  Your password has been changed. You can now log in with your
                  new password.
                </p>
                <Link
                  href="/login"
                  className="block w-full rounded-xl bg-[#334f2b] px-4 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#4a6741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334f2b]"
                >
                  Go to log in
                </Link>
              </div>
            ) : (
              /* ФОРМА НОВОГО ПАРОЛЯ */
              <>
                <div className="mb-9">
                  <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                    Set a new password
                  </h1>
                  <p className="text-sm leading-6 text-gray-500">
                    Choose a strong password you haven't used before.
                  </p>
                </div>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  {/* NEW PASSWORD */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-medium text-on-surface"
                    >
                      New password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="At least 8 characters"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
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
                        {showPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* CONFIRM PASSWORD */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-medium text-on-surface"
                    >
                      Confirm new password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Repeat your password"
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={128}
                      required
                      className="w-full rounded-xl border border-outline-variant bg-white px-4 py-3 text-sm outline-none transition focus:border-[#334f2b] focus:ring-2 focus:ring-[#334f2b]/10"
                    />
                  </div>

                  {/* ERROR */}
                  {error && (
                    <p role="alert" className="text-sm text-error">
                      {error}
                    </p>
                  )}

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-[#334f2b] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4a6741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334f2b] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Saving..." : "Reset password"}
                  </button>
                </form>

                <Link
                  href="/login"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-[#334f2b] hover:underline md:justify-start"
                >
                  <ArrowLeft size={16} />
                  Back to log in
                </Link>
              </>
            )}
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
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md lg:bottom-8 lg:left-8 lg:right-8 lg:p-7">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80">
              Almost there
            </p>
            <h2 className="text-xl font-semibold leading-tight lg:text-3xl">
              A fresh start, and back to the adventures.
            </h2>
            <p className="mt-3 hidden max-w-md text-sm leading-6 text-white/85 lg:block">
              Set a new password and your pet's memories will be waiting for
              you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// useSearchParams требует Suspense, иначе сборка (next build) упадёт
export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordContent />
    </Suspense>
  );
}
