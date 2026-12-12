import { Card } from "./Card";
import { Icon } from "./Icon";

export function Empty({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <Card className="p-10 text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
        <Icon name={icon} className="text-[28px]" />
      </div>
      <p className="text-[18px] font-semibold">{title}</p>
      <p className="text-on-surface-variant mt-1">{text}</p>
    </Card>
  );
}
