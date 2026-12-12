import { Settings, UserRound } from "lucide-react";
import Link from "next/link";

export function SidebarProfile() {
  return (
    <div className="border-t border-surface-variant p-5">
      <Link
        href="/settings"
        className="flex items-center gap-3 rounded-xl p-2
              hover:bg-surface-container-low"
      >
        <div
          className="flex h-10 w-10 items-center justify-center
              rounded-full bg-surface-container"
        >
          <UserRound size={20} className="text-outline" />
        </div>

        <div className="flex-1">
          <p className="text-sm font-medium">My Account</p>
          <p className="text-xs text-outline">Account settings</p>
        </div>

        <Settings size={18} className="text-outline" />
      </Link>
    </div>
  );
}
