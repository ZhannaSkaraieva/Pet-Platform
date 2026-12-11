"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PawPrint } from "lucide-react";

type Species = "DOG" | "CAT" | "BIRD" | "RODENT" | "REPTILE" | "OTHER";

type Gender = "MALE" | "FEMALE";

type PetFormData = {
  name: string;
  species: Species;
  breed: string;
  gender: Gender | "";
  dateOfBirth: string;
  description: string;
};

const initialForm: PetFormData = {
  name: "",
  species: "DOG",
  breed: "",
  gender: "",
  dateOfBirth: "",
  description: "",
};

const speciesOptions = [
  { value: "DOG", label: "Dog" },
  { value: "CAT", label: "Cat" },
  { value: "BIRD", label: "Bird" },
  { value: "RODENT", label: "Rodent" },
  { value: "REPTILE", label: "Reptile" },
  { value: "OTHER", label: "Other" },
] as const;

export function PetForm() {
  const router = useRouter();

  const [formData, setFormData] = useState<PetFormData>(initialForm);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Update one field without changing the others
  function handleChange(field: keyof PetFormData, value: string) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!formData.gender) {
      setError("Please select your pet's gender.");
      return;
    }

    setIsLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(`${apiUrl}/pets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: formData.name.trim(),
          species: formData.species,
          breed: formData.breed.trim(),
          gender: formData.gender,
          dateOfBirth: new Date(
            `${formData.dateOfBirth}T00:00:00.000Z`,
          ).toISOString(),
          description: formData.description.trim() || undefined,
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);

        throw new Error(result?.message || "Could not create pet profile.");
      }

      const createdPet = await response.json();

      router.push(`/pets/${createdPet.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-outline-variant
      bg-surface-container-lowest p-6 shadow-sm md:p-10"
    >
      {/* Form heading */}
      <div className="mb-8 flex items-center gap-3">
        <div
          className="flex h-12 w-12 items-center
          justify-center rounded-full bg-primary-fixed
          text-primary"
        >
          <PawPrint size={24} />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-on-background">
            Pet information
          </h2>
          <p className="text-sm text-on-surface-variant">
            Tell us a little about your pet.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Pet name */}
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Pet's name *
          </label>

          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Enter your pet's name"
            className="w-full rounded-xl border border-outline-variant
            bg-surface px-4 py-3 outline-none transition
            focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
        </div>

        {/* Species */}
        <div>
          <label htmlFor="species" className="mb-2 block text-sm font-medium">
            Animal type *
          </label>

          <select
            id="species"
            name="species"
            required
            value={formData.species}
            onChange={(e) => handleChange("species", e.target.value)}
            className="w-full rounded-xl border border-outline-variant
            bg-surface px-4 py-3 outline-none transition
            focus:border-primary"
          >
            {speciesOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Breed and Gender */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="breed" className="mb-2 block text-sm font-medium">
              Breed *
            </label>

            <input
              id="breed"
              name="breed"
              type="text"
              required
              maxLength={100}
              value={formData.breed}
              onChange={(e) => handleChange("breed", e.target.value)}
              placeholder="e.g. Golden Retriever"
              className="w-full rounded-xl border border-outline-variant
              bg-surface px-4 py-3 outline-none transition
              focus:border-primary"
            />
          </div>

          <div>
            <label htmlFor="gender" className="mb-2 block text-sm font-medium">
              Gender *
            </label>

            <select
              id="gender"
              name="gender"
              required
              value={formData.gender}
              onChange={(e) => handleChange("gender", e.target.value)}
              className="w-full rounded-xl border border-outline-variant
              bg-surface px-4 py-3 outline-none transition
              focus:border-primary"
            >
              <option value="" disabled>
                Select gender
              </option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>
          </div>
        </div>

        {/* Date of birth */}
        <div>
          <label
            htmlFor="dateOfBirth"
            className="mb-2 block text-sm font-medium"
          >
            Date of birth *
          </label>

          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            required
            max={new Date().toISOString().split("T")[0]}
            value={formData.dateOfBirth}
            onChange={(e) => handleChange("dateOfBirth", e.target.value)}
            className="w-full rounded-xl border border-outline-variant
            bg-surface px-4 py-3 outline-none transition
            focus:border-primary"
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="mb-2 block text-sm font-medium"
          >
            About your pet
            <span className="ml-2 font-normal text-on-surface-variant">
              (optional)
            </span>
          </label>

          <textarea
            id="description"
            name="description"
            rows={4}
            maxLength={1000}
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Tell us something special about your pet..."
            className="w-full resize-y rounded-xl border
            border-outline-variant bg-surface px-4 py-3
            outline-none transition focus:border-primary"
          />
        </div>
      </div>

      {/* Error message */}
      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-error-container
          px-4 py-3 text-sm text-on-error-container"
        >
          {error}
        </p>
      )}

      {/* Submit */}
      <div
        className="mt-8 flex flex-col-reverse gap-3 sm:flex-row
        sm:justify-end"
      >
        <button
          type="button"
          onClick={() => router.back()}
          disabled={isLoading}
          className="rounded-xl border border-outline-variant
          px-6 py-3 text-sm font-semibold transition
          hover:bg-surface-container disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-primary px-7 py-3
          text-sm font-semibold text-on-primary transition
          hover:bg-primary-container disabled:cursor-not-allowed
          disabled:opacity-60"
        >
          {isLoading ? "Creating..." : "Create pet profile"}
        </button>
      </div>
    </form>
  );
}
