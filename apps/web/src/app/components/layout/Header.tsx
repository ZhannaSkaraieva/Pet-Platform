import { Bell, Search } from "lucide-react";
import Link from "next/link";
import { PetSwitcher } from "../header/PetSwitcher";

export function Header() {
  return (
    <header
      className="sticky top-0 z-30 flex h-18
          items-center justify-between border-b border-surface-variant
          bg-white/90 px-5 backdrop-blur-xl md:px-10"
    >
      <PetSwitcher
        pets={[
          { id: "bonya", name: "Bonya" },
          { id: "rex", name: "Rex" }, // пример
        ]}
      />

      <div className="flex items-center gap-4">
        <div
          className="hidden h-10 w-64 items-center gap-2
              rounded-full border border-surface-variant bg-surface-container-low
              px-4 sm:flex"
        >
          <Search size={18} className="text-outline" />
          <input
            placeholder="Search TailWag..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <button
          aria-label="Notifications"
          className="relative rounded-full p-2 hover:bg-surface-container"
        >
          <Bell size={21} />
        </button>
      </div>
    </header>
  );
}
