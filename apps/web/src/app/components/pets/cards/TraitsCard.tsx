import { Pet } from "@/types/pet";
import { Card } from "../ui/Card";

export function TraitsCard({ pet }: { pet: Pet }) {
  if (!pet.traits?.length) return null;
  return (
    <Card className="p-5">
      <h3 className="text-[13px] uppercase tracking-wider text-on-surface-variant mb-4 font-medium">
        Personality Traits
      </h3>
      <div className="flex flex-wrap gap-2">
        {pet.traits.map((t) => (
          <span
            key={t}
            className="px-4 py-2 bg-primary/10 text-[#4a6741] rounded-full text-[13px] font-medium"
          >
            {t}
          </span>
        ))}
      </div>
    </Card>
  );
}
