"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <nav className="flex-1 space-y-2 px-4 pt-4">
      {navigation.map(({ label, icon: Icon, href }) => {
        const active = pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-surface-container hover:text-primary ${
              active
                ? "bg-surface-container text-primary"
                : "text-on-surface-variant"
            }`}
          >
            <Icon size={20} strokeWidth={1.7} />
            <span className="text-sm">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
