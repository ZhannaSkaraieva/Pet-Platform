"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, Plus } from "lucide-react";
import { SwitchPetIcon } from "../icons/SwitchPetIcon";
import { ChevronDownIcon } from "../icons/ChevronDownIcon";

export type Pet = { id: string; name: string };

const STORAGE_KEY = "tailwag:selectedPet";

export function PetSwitcher({ pets }: { pets: Pet[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  // если открыта страница своего питомца, выбран именно он
  const urlId = pets.find((p) => pathname === `/pets/${p.id}`)?.id;
  const selected = pets.find((p) => p.id === (urlId ?? savedId)) ?? pets[0];

  useEffect(() => {
    setSavedId(localStorage.getItem(STORAGE_KEY));
  }, []);

  useEffect(() => {
    if (!urlId) return;
    setSavedId(urlId);
    localStorage.setItem(STORAGE_KEY, urlId);
  }, [urlId]);

  // закрытие по клику мимо и по Escape
  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function selectPet(id: string) {
    setSavedId(id);
    localStorage.setItem(STORAGE_KEY, id);
    setOpen(false);
    router.push(`/pets/${id}`);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex h-10 items-center gap-3 rounded-full border
          border-surface-variant bg-surface-container-low px-5 text-base"
      >
        <SwitchPetIcon />
        <span>{selected ? `Switch Pet: ${selected.name}` : "Add a pet"}</span>
        <span className={open ? "rotate-180" : ""}>
          <ChevronDownIcon />
        </span>
      </button>

      {open && (
        <div
          className="absolute left-0 top-14 z-50 w-60 overflow-hidden
            rounded-2xl border border-surface-variant bg-white py-2 shadow-lg"
        >
          {pets.map((pet) => (
            <button
              key={pet.id}
              type="button"
              onClick={() => selectPet(pet.id)}
              className="flex w-full items-center justify-between px-4 py-2
                text-left text-sm hover:bg-surface-container-low"
            >
              {pet.name}
              {pet.id === selected?.id && <Check size={16} />}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              router.push("/pets/new");
            }}
            className="flex w-full items-center gap-2 border-t
              border-surface-variant px-4 py-2 text-left text-sm text-primary"
          >
            <Plus size={16} />
            NEW ENTRY
          </button>
        </div>
      )}
    </div>
  );
}
