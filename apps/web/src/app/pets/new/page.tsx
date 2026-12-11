import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PetForm } from "../../components/pets/PetForm";
export default function NewPetPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-10 md:px-10">
      <div className="mx-auto max-w-3xl">
        {/* Back navigation */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2
          text-sm text-on-surface-variant transition
          hover:text-primary"
        >
          <ArrowLeft size={18} />
          Back to main page
        </Link>

        {/* Page heading */}
        <div className="mb-10">
          <p
            className="mb-3 text-sm font-medium
            uppercase tracking-wider text-primary"
          >
            TailWag · New pet
          </p>

          <h1
            className="mb-3 text-3xl font-semibold
            tracking-tight text-on-background md:text-4xl"
          >
            Let's meet your pet
          </h1>

          <p
            className="max-w-xl text-base leading-7
            text-on-surface-variant"
          >
            Create a personal profile for your furry family member. You can add
            more details later.
          </p>
        </div>

        {/* Pet form */}
        <PetForm />
      </div>
    </main>
  );
}
