import Image from "next/image";
import Link from "next/link";
import {
  HeartPulse,
  CalendarDays,
  MapPin,
  Users,
  PawPrint,
  ArrowRight,
} from "lucide-react";
import { TailWagIcon } from "./components/icons/TailWagIcon";

const features = [
  {
    icon: HeartPulse,
    title: "Health tracking",
    description:
      "Keep medical records, vaccinations and health history organized.",
  },
  {
    icon: CalendarDays,
    title: "Pet calendar",
    description: "Manage appointments and never miss an important moment.",
  },
  {
    icon: MapPin,
    title: "Nearby places",
    description: "Discover pet-friendly places and services around you.",
  },
  {
    icon: Users,
    title: "Pet community",
    description: "Share experiences and connect with other pet owners.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-color-background text-on-surface">
      {/* HEADER */}
      <header className="border-b border-outline-variant/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-2">
            <PawPrint size={30} className="text-[#334f2b]" />
            <span className="text-2xl font-bold">TailWag</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm text-gray-600 hover:text-[#334f2b]"
            >
              Features
            </a>

            <a
              href="#about"
              className="text-sm text-gray-600 hover:text-[#334f2b]"
            >
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-[#334f2b] hover:underline"
            >
              Log in
            </Link>

            <Link
              href="/register"
              className="rounded-xl bg-[#334f2b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4a6741]"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#496640]">
            Your pet's world, all in one place
          </p>

          <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
            Every pet has a story.
            <span className="text-[#496640]"> Let's make it special.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-500">
            Care for their health, organize everyday life and celebrate every
            little moment. Everything about your best friend, in one place.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[#334f2b] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4a6741]"
            >
              Create your account
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-outline-variant px-7 py-3.5 text-sm font-semibold text-[#334f2b] transition hover:bg-white"
            >
              I already have an account
            </Link>
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="relative h-95 overflow-hidden rounded-4xl md:h-130">
          <Image
            src="/images/running-dog.png"
            alt="Happy golden retriever running through a meadow"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#496640]">
              Everything in one place
            </p>

            <h2 className="text-3xl font-semibold md:text-4xl">
              Everything your pet needs
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500">
              From health records to everyday adventures, take care of every
              part of your pet's life.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-outline-variant/60 bg-[#fcf8f9] p-6 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf1e6] text-[#334f2b]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mb-3 font-semibold">{feature.title}</h3>

                  <p className="text-sm leading-6 text-gray-500">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <PawPrint size={36} className="mx-auto mb-5 text-[#496640]" />

          <h2 className="text-3xl font-semibold">Because they're family.</h2>

          <p className="mt-5 text-base leading-7 text-gray-500">
            TailWag brings everything you need to care for your pet into one
            simple and welcoming space. Keep their memories, health information
            and everyday life organized.
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#334f2b] px-6 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Their story starts with you.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/75">
            Create your free account and give your pet a special place for
            everything that matters.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[#334f2b] transition hover:bg-[#f1f5ed]"
          >
            Join TailWag
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-outline-variant/50 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <PawPrint size={22} className="text-[#334f2b]" />
            TailWag
          </Link>

          <p className="text-sm text-gray-500">
            © 2026 TailWag. Made with love for pets.
          </p>

          <Link
            href="/login"
            className="text-sm text-[#334f2b] hover:underline"
          >
            Log in
          </Link>
        </div>
      </footer>
    </div>
  );
}
