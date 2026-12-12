import { Pet } from "@/types/pet";
import { Card } from "../ui/Card";

export function AboutPanel({ pet }: { pet: Pet }) {
  const rows: [string, string | undefined][] = [
    ["Breed", pet.breed],
    ["Sex", pet.sex === "male" ? "Male" : "Female"],
    ["Age", pet.age],
    ["City", pet.city],
  ];
  return (
    <>
      <h2 className="text-[24px] leading-[32px] font-semibold tracking-[-0.01em]">
        About {pet.name}
      </h2>
      <Card className="px-6">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div
              key={k}
              className="flex items-center justify-between py-4 border-b border-[#E5E5E1] last:border-0"
            >
              <span className="text-on-surface-variant">{k}</span>
              <span className="font-medium">{v}</span>
            </div>
          ))}
      </Card>
      {pet.bio && (
        <Card className="p-6">
          <p className="text-[18px] leading-[28px] text-on-surface-variant">
            {pet.bio}
          </p>
        </Card>
      )}
    </>
  );
}
