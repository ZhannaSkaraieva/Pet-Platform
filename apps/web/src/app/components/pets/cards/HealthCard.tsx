import { Pet } from "@/types/pet";
import { Icon } from "../ui/Icon";
import { Card } from "../ui/Card";

export function HealthCard({ pet }: { pet: Pet }) {
  const h = pet.health ?? {};
  const ok = h.status !== "attention";
  const Item = ({
    icon,
    label,
    title,
    note,
    green,
  }: {
    icon: string;
    label: string;
    title: string;
    note?: string;
    green?: boolean;
  }) => (
    <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-2xl">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${green ? "bg-[#4a6741] text-[#c2e4b4]" : "bg-[#eae7e8] text-on-surface-variant"}`}
      >
        <Icon name={icon} />
      </div>
      <div className="min-w-0">
        <p className="text-[12px] text-on-surface-variant uppercase tracking-wider">
          {label}
        </p>
        <p className="text-[18px] leading-[26px] font-medium">{title}</p>
        {note && (
          <p className="text-[12px] text-on-surface-variant mt-1">{note}</p>
        )}
      </div>
    </div>
  );
  const hasData = h.nextVaccination || (h.medications && h.medications.length);
  return (
    <Card className="p-5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#fe932c]/15 rounded-bl-full pointer-events-none" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] flex items-center gap-2">
            <Icon name="medical_services" className="text-[#904d00]" /> Health
            Status
          </h3>
          <span
            className={`px-3 py-1 rounded-full text-[12px] font-semibold tracking-wider uppercase whitespace-nowrap ${ok ? "bg-primary/10 text-primary" : "bg-[#fe932c]/30 text-[#904d00]"}`}
          >
            {ok ? "Up to date" : "Needs attention"}
          </span>
        </div>
        <div className="space-y-3">
          {h.nextVaccination && (
            <Item
              icon="vaccines"
              label="Next vaccination"
              title={h.nextVaccination.date}
              note={h.nextVaccination.note}
              green
            />
          )}
          {h.medications?.map((m, i) => (
            <Item
              key={i}
              icon="medication"
              label="Active medication"
              title={m.name}
              note={m.note}
            />
          ))}
          {!hasData && (
            <p className="text-on-surface-variant">
              Медицинских данных пока нет.
            </p>
          )}
        </div>
        {pet.isOwner && (
          <button className="mt-4 w-full h-11 bg-white border border-[#E5E5E1] rounded-lg text-[13px] font-medium hover:bg-surface-container-low transition-colors">
            Update health record
          </button>
        )}
      </div>
    </Card>
  );
}
