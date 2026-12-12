export type TabId = "posts" | "about" | "health" | "achievements" | "events";

const TABS: { id: TabId; label: string }[] = [
  { id: "posts", label: "Posts" },
  { id: "about", label: "About" },
  { id: "health", label: "Health" },
  { id: "achievements", label: "Achievements" },
  { id: "events", label: "Events" },
];

type Props = {
  tab: TabId;
  onChange: (tab: TabId) => void;
  healthAttention?: boolean;
};

export function PetTabs({ tab, onChange, healthAttention }: Props) {
  return (
    <div className="sticky top-[72px] z-30 mt-6 border-b border-[#E5E5E1] bg-[#FAF9F6]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-[1280px] overflow-x-auto px-4 [scrollbar-width:none] md:px-6">
        <nav className="flex min-w-max items-center gap-8">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onChange(t.id)}
                className={`relative flex items-center gap-2 py-4 text-[13px] uppercase tracking-wider transition-colors ${
                  active
                    ? "font-semibold text-primary"
                    : "font-medium text-on-surface-variant hover:text-[#1A1A1B]"
                }`}
              >
                {t.label}
                {t.id === "health" && healthAttention && (
                  <span className="h-2 w-2 rounded-full bg-[#904d00]" />
                )}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
