import Link from "next/link";

import { Plus } from "lucide-react";
import { features } from "@/lib/features";

export default function MainPage() {
  return (
    <>
      {/* WELCOME */}
      <section className="mb-10">
        <p
          className="mb-3 text-sm font-medium uppercase
              tracking-[0.15em] text-[#496640]"
        >
          Your journey starts here
        </p>

        <h1
          className="mb-3 text-3xl font-semibold tracking-tight
              md:text-4xl"
        >
          Welcome to TailWag!
        </h1>

        <p className="max-w-xl text-base leading-7 text-outline">
          A special place for everything about your pets. Create your first pet
          profile and start building their story.
        </p>
      </section>

      {/* ADD FIRST PET */}
      <section className="mb-12">
        <Link
          href="/pets/new"
          className="group flex min-h-85 flex-col
                items-center justify-center rounded-3xl
                border border-dashed border-outline-variant
                bg-white px-6 py-12 text-center
                transition-all duration-300
                hover:border-primary hover:bg-[#f8faf6]
                hover:shadow-[0_8px_24px_rgba(26,26,27,0.04)]"
        >
          <div
            className="mb-6 flex h-20 w-20 items-center
                justify-center rounded-full bg-surface-container
                text-primary transition-all duration-300
                group-hover:scale-110 group-hover:bg-[#caecbc]"
          >
            <Plus size={38} strokeWidth={1.5} />
          </div>

          <h2 className="mb-3 text-2xl font-semibold">Add your first pet</h2>

          <p
            className="mb-7 max-w-md text-sm leading-6
                text-outline"
          >
            Create a personal profile for your furry friend. Keep their health
            records, appointments, photos and important moments in one place.
          </p>

          <span
            className="inline-flex items-center gap-2
                rounded-lg bg-primary px-7 py-3
                text-sm font-semibold text-white transition
                group-hover:bg-[#4a6741]"
          >
            <Plus size={18} />
            Add a pet
          </span>
        </Link>
      </section>

      {/* FEATURES */}
      <section>
        <div className="mb-6">
          <h2 className="text-xl font-semibold">Everything your pet needs</h2>
          <p className="mt-2 text-sm text-outline">
            Explore what you can do with TailWag.
          </p>
        </div>

        <div
          className="grid grid-cols-1 gap-4
              sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-surface-variant
                      bg-white p-6 transition hover:shadow-sm"
              >
                <div
                  className="mb-5 flex h-11 w-11
                      items-center justify-center rounded-xl
                      bg-surface-container text-primary"
                >
                  <Icon size={22} />
                </div>

                <h3 className="mb-2 font-semibold">{feature.title}</h3>

                <p className="text-sm leading-6 text-outline">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
