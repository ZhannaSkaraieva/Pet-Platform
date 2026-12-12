import { Pet } from "@/types/pet";
import { Card } from "../ui/Card";
import { Empty } from "../ui/EmptyState";

export function EventsPanel({ pet }: { pet: Pet }) {
  const events = pet.events ?? [];
  if (!events.length)
    return (
      <Empty
        icon="festival"
        title="Нет событий"
        text="Здесь появятся выставки, прогулки и встречи."
      />
    );
  return (
    <>
      <h2 className="text-[24px] leading-[32px] font-semibold tracking-[-0.01em]">
        Events
      </h2>
      <Card className="px-6">
        {events.map((e, i) => (
          <div key={i} className="py-4 border-b border-[#E5E5E1] last:border-0">
            <p className="font-medium">{e.title}</p>
            <p className="text-[12px] text-on-surface-variant">{e.date}</p>
          </div>
        ))}
      </Card>
    </>
  );
}
