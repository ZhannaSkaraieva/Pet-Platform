"use client";

import { TailWagIcon } from "../icons/TailWagIcon";
import { SidebarNav } from "./SidebarNav";
import { SidebarProfile } from "./SidebarProfile";
import Link from "next/link";

export function Sidebar() {
  return (
    <aside
      className="fixed left-0 top-0 z-40 hidden h-screen w-64
        flex-col border-r border-surface-variant bg-white md:flex"
    >
      <Link href="/main" className="flex items-center gap-3 p-8">
        <TailWagIcon />
        <span className="text-2xl font-semibold text-primary">TailWag</span>
      </Link>
      <SidebarNav />
      <SidebarProfile />
    </aside>
  );
}
