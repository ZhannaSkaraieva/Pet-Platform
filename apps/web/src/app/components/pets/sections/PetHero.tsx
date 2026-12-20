import { Pet } from "@/types/pet";
import { Icon } from "../ui/Icon";

export function Pethero({
  pet,
  following,
  onFollow,
  onEdit,
  onShare,
}: {
  pet: Pet;
  following: boolean;
  onFollow: () => void;
  onEdit?: () => void;
  onShare?: () => void;
}) {
  const Dot = () => (
    <span className="w-1.5 h-1.5 rounded-full bg-outline-variant/70" />
  );
  const Meta = ({ icon, text }: { icon: string; text?: string }) =>
    text ? (
      <>
        <Dot />
        <div className="flex items-center gap-1 text-on-surface-variant">
          <Icon name={icon} className="text-[16px]" />
          <span>{text}</span>
        </div>
      </>
    ) : null;

  return (
    <section className="relative">
      <div className="relative h-[260px] md:h-[300px] overflow-hidden">
        {pet.cover ? (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${pet.cover}')` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#4a6741]/30 to-[#fe932c]/20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/30 to-transparent" />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="relative -mt-20 flex flex-col md:flex-row md:items-end gap-4 md:gap-8">
          <div className="shrink-0">
            {pet.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={pet.avatar}
                alt={pet.name}
                className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-xl relative z-10"
              />
            ) : (
              <div className="w-40 h-40 rounded-full border-4 border-white shadow-xl bg-primary/10 text-primary flex items-center justify-center relative z-10">
                <Icon name="pets" fill className="text-[64px]" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 pb-1">
            <div className="flex items-center gap-2">
              <h1 className="text-[32px] md:text-[48px] leading-[40px] md:leading-[56px] font-semibold tracking-[-0.02em]">
                {pet.name}
              </h1>
              {pet.verified && (
                <Icon
                  name="verified"
                  fill
                  className="text-primary text-[28px]"
                />
              )}
            </div>
            <div className="flex items-center gap-x-4 gap-y-1 flex-wrap mt-1">
              <span className="text-[13px] uppercase tracking-widest text-primary font-semibold">
                {pet.breed}
              </span>
              <Meta
                icon={pet.sex === "male" ? "male" : "female"}
                text={pet.sex === "male" ? "Male" : "Female"}
              />
              <Meta icon="cake" text={pet.age} />
              <Meta icon="location_on" text={pet.city} />
            </div>
            {pet.bio && (
              <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-xl mt-3">
                {pet.bio}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 md:pb-1">
            {pet.isOwner ? (
              <button
                onClick={onEdit}
                className="flex items-center gap-2 px-8 h-12 bg-primary text-white rounded-lg hover:bg-[#4a6741] transition-colors text-[13px] font-semibold uppercase tracking-wider"
              >
                <Icon name="edit" className="text-[18px]" /> Edit profile
              </button>
            ) : (
              <button
                onClick={onFollow}
                className={`px-8 h-12 rounded-lg transition-colors text-[13px] font-semibold uppercase tracking-wider ${
                  following
                    ? "bg-white border border-[#E5E5E1] text-[#1A1A1B] hover:bg-surface-container-low"
                    : "bg-primary text-white hover:bg-[#4a6741]"
                }`}
              >
                {following ? "Following" : `Follow ${pet.name}`}
              </button>
            )}
            <button
              onClick={onShare}
              className="w-12 h-12 flex items-center justify-center bg-white border border-[#E5E5E1] rounded-full hover:bg-surface-container-low transition-colors"
            >
              <Icon name="share" />
            </button>
            <button className="w-12 h-12 flex items-center justify-center bg-white border border-[#E5E5E1] rounded-full hover:bg-surface-container-low transition-colors">
              <Icon name="more_vert" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
