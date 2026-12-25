'use client';

import { Suspense, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import {
  PawPrint,
  CheckCircle2,
  XCircle,
  Loader2,
  LinkIcon,
} from 'lucide-react';

function VerifyEmailContent() {
  // Токен лежит в адресе страницы: /verify-email?token=...
  const token = useSearchParams().get('token');

  // useMutation описывает ДЕЙСТВИЕ (отправку токена на сервер).
  // Состояния: verify.isPending (идёт запрос), verify.isSuccess (успех),
  // verify.error (ошибка), verify.data (ответ).
  const verify = useMutation({
    mutationFn: async (token: string) => {
      const res = await fetch('/api/auth/email/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await res.json().catch(() => ({}));

      // res.ok равно false для кодов ошибок (400 и т.д.)
      if (!res.ok) {
        const message = Array.isArray(data.message)
          ? data.message.join('. ')
          : data.message;
        throw new Error(message ?? 'Something went wrong. Please try again.');
      }

      // При успехе бэк отвечает: { email, isVerified: true }
      return data as { email: string; isVerified: boolean };
    },
  });

  // Запрос отправляется один раз, сразу при открытии страницы.
  // Ссылка из письма одноразовая, поэтому нельзя отправлять её дважды.
  // В режиме разработки React вызывает useEffect дважды, и без защиты
  // второй запрос получил бы ошибку «ссылка уже использована».
  // useRef хранит флаг «уже отправили» и не сбрасывается между вызовами.
  const started = useRef(false);

  useEffect(() => {
    if (!token || started.current) return;
    started.current = true;
    verify.mutate(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-[#fcf8f9] md:grid-cols-2 xl:grid-cols-[1fr_1.1fr]">
      {/* LEFT SIDE — STATUS */}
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
          <div className="mx-auto w-full max-w-md text-center md:text-left">
            {!token ? (
              /* НЕТ ТОКЕНА В АДРЕСЕ */
              <>
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#904d00]/10 text-[#904d00] md:mx-0">
                  <LinkIcon size={26} />
                </div>
                <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                  Invalid link
                </h1>
                <p className="mb-8 text-sm leading-6 text-gray-500">
                  This verification link is missing or incomplete. Open the link
                  from your email again.
                </p>
                <Link
                  href="/login"
                  className="block w-full rounded-xl bg-[#334f2b] px-4 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#4a6741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334f2b]"
                >
                  Go to log in
                </Link>
              </>
            ) : verify.isSuccess ? (
              /* ПОЧТА ПОДТВЕРЖДЕНА */
              <>
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#334f2b]/10 text-[#334f2b] md:mx-0">
                  <CheckCircle2 size={28} />
                </div>
                <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                  Email verified
                </h1>
                <p className="mb-8 text-sm leading-6 text-gray-500">
                  Your address{' '}
                  <span className="font-medium text-on-surface">
                    {verify.data.email}
                  </span>{' '}
                  has been confirmed. You can now log in.
                </p>
                <Link
                  href="/login"
                  className="block w-full rounded-xl bg-[#334f2b] px-4 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#4a6741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334f2b]"
                >
                  Go to log in
                </Link>
              </>
            ) : verify.isError ? (
              /* ОШИБКА: ссылка неверная или просрочена */
              <>
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#ba1a1a]/10 text-[#ba1a1a] md:mx-0">
                  <XCircle size={28} />
                </div>
                <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                  Verification failed
                </h1>
                <p className="mb-8 text-sm leading-6 text-gray-500">
                  {verify.error.message}. If you already confirmed your email,
                  just log in. Otherwise log in to request a new link.
                </p>
                <Link
                  href="/login"
                  className="block w-full rounded-xl bg-[#334f2b] px-4 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#4a6741] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334f2b]"
                >
                  Go to log in
                </Link>
              </>
            ) : (
              /* ИДЁТ ПРОВЕРКА */
              <>
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#334f2b]/10 text-[#334f2b] md:mx-0">
                  <Loader2 size={28} className="animate-spin" />
                </div>
                <h1 className="mb-3 text-3xl font-semibold tracking-tight text-on-surface md:text-4xl">
                  Verifying your email...
                </h1>
                <p className="text-sm leading-6 text-gray-500">
                  Please wait a moment.
                </p>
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
            className="object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md lg:bottom-8 lg:left-8 lg:right-8 lg:p-7">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80">
              Welcome to the pack
            </p>
            <h2 className="text-xl font-semibold leading-tight lg:text-3xl">
              One last step before the adventures begin.
            </h2>
            <p className="mt-3 hidden max-w-md text-sm leading-6 text-white/85 lg:block">
              Confirming your email keeps your account safe and your pet&aposs
              memories in good hands.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// useSearchParams требует Suspense, иначе сборка (next build) упадёт
export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailContent />
    </Suspense>
  );
}
