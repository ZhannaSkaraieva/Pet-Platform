import { Pet } from "@/types/pet";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";

export function AchievementsCard({ pet }: { pet: Pet }) {
  const list = pet.achievements ?? [];
  return (
    <Card className="p-5">
      <h3 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] flex items-center gap-2 mb-3">
        <Icon name="workspace_premium" fill className="text-[#fe932c]" />{" "}
        Achievements
      </h3>
      {list.length === 0 && (
        <p className="text-on-surface-variant">Достижений пока нет.</p>
      )}
      {list.map((a, i) => (
        <div
          key={i}
          className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-container-low transition-colors cursor-pointer"
        >
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform ${a.tone === "amber" ? "bg-gradient-to-br from-[#fe932c] to-[#904d00]" : "bg-gradient-to-br from-[#5f605e] to-[#474846]"}`}
          >
            <span className="text-2xl">{a.emoji ?? "🏅"}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold leading-snug">{a.title}</p>
            <p className="text-[12px] text-on-surface-variant flex items-center gap-1 mt-0.5">
              {a.verified && (
                <Icon
                  name="verified"
                  fill
                  className="text-[14px] text-primary"
                />
              )}
              {a.note}
            </p>
          </div>
          <Icon
            name="chevron_right"
            className="text-on-surface-variant group-hover:text-primary transition-colors"
          />
        </div>
      ))}
    </Card>
  );
}
