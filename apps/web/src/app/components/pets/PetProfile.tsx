"use client";

import { useState } from "react";

/* ============ ТИПЫ ============ */
export type Pet = {
  id: string;
  name: string;
  verified?: boolean;
  breed: string;
  sex: "female" | "male";
  age?: string;
  city?: string;
  bio?: string;
  avatar?: string;
  cover?: string;
  isOwner?: boolean;
  posts?: { img: string; caption?: string; likes?: number }[];
  health?: {
    status?: "up_to_date" | "attention";
    nextVaccination?: { date: string; note?: string };
    medications?: { name: string; note?: string }[];
  };
  achievements?: {
    title: string;
    note?: string;
    verified?: boolean;
    emoji?: string;
    tone?: "amber" | "gray";
  }[];
  traits?: string[];
  events?: { title: string; date: string }[];
};

type TabId = "posts" | "about" | "health" | "achievements" | "events";

const TABS: { id: TabId; label: string }[] = [
  { id: "posts", label: "Posts" },
  { id: "about", label: "About" },
  { id: "health", label: "Health" },
  { id: "achievements", label: "Achievements" },
  { id: "events", label: "Events" },
];

/* ============ МЕЛКИЕ ЧАСТИ ============ */
function Icon({
  name,
  className = "",
  fill = false,
}: {
  name: string;
  className?: string;
  fill?: boolean;
}) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${fill ? 400 : 300}`,
      }}
    >
      {name}
    </span>
  );
}

const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`bg-white border border-[#E5E5E1] rounded-[24px] ${className}`}
  >
    {children}
  </div>
);

function Empty({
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
      <div className="w-14 h-14 mx-auto rounded-full bg-[#334f2b]/10 text-[#334f2b] flex items-center justify-center mb-4">
        <Icon name={icon} className="text-[28px]" />
      </div>
      <p className="text-[18px] font-semibold">{title}</p>
      <p className="text-[#434840] mt-1">{text}</p>
    </Card>
  );
}

/* ============ БЛОКИ ============ */
function Hero({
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
    <span className="w-1.5 h-1.5 rounded-full bg-[#c3c8bd]/70" />
  );
  const Meta = ({ icon, text }: { icon: string; text?: string }) =>
    text ? (
      <>
        <Dot />
        <div className="flex items-center gap-1 text-[#434840]">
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
              <div className="w-40 h-40 rounded-full border-4 border-white shadow-xl bg-[#334f2b]/10 text-[#334f2b] flex items-center justify-center relative z-10">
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
                  className="text-[#334f2b] text-[28px]"
                />
              )}
            </div>
            <div className="flex items-center gap-x-4 gap-y-1 flex-wrap mt-1">
              <span className="text-[13px] uppercase tracking-widest text-[#334f2b] font-semibold">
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
              <p className="text-[18px] leading-[28px] text-[#434840] max-w-xl mt-3">
                {pet.bio}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 md:pb-1">
            {pet.isOwner ? (
              <button
                onClick={onEdit}
                className="flex items-center gap-2 px-8 h-12 bg-[#334f2b] text-white rounded-lg hover:bg-[#4a6741] transition-colors text-[13px] font-semibold uppercase tracking-wider"
              >
                <Icon name="edit" className="text-[18px]" /> Edit profile
              </button>
            ) : (
              <button
                onClick={onFollow}
                className={`px-8 h-12 rounded-lg transition-colors text-[13px] font-semibold uppercase tracking-wider ${
                  following
                    ? "bg-white border border-[#E5E5E1] text-[#1A1A1B] hover:bg-[#f6f3f4]"
                    : "bg-[#334f2b] text-white hover:bg-[#4a6741]"
                }`}
              >
                {following ? "Following" : `Follow ${pet.name}`}
              </button>
            )}
            <button
              onClick={onShare}
              className="w-12 h-12 flex items-center justify-center bg-white border border-[#E5E5E1] rounded-full hover:bg-[#f6f3f4] transition-colors"
            >
              <Icon name="share" />
            </button>
            <button className="w-12 h-12 flex items-center justify-center bg-white border border-[#E5E5E1] rounded-full hover:bg-[#f6f3f4] transition-colors">
              <Icon name="more_vert" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PostsGrid({ pet }: { pet: Pet }) {
  const posts = pet.posts ?? [];
  if (!posts.length)
    return (
      <Empty
        icon="photo_camera"
        title="Пока нет записей"
        text={
          pet.isOwner
            ? "Добавьте первое фото через «New Entry»."
            : `${pet.name} ещё ничего не публиковал(а).`
        }
      />
    );
  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-[24px] leading-[32px] font-semibold tracking-[-0.01em]">
          Recent Adventures
        </h2>
        <button className="text-[13px] uppercase tracking-wider text-[#334f2b] font-semibold hover:text-[#4a6741]">
          View all
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {posts.map((post, i) => (
          <div
            key={i}
            className={`group relative overflow-hidden rounded-[24px] bg-[#f0edee] cursor-pointer border border-[#E5E5E1] hover:shadow-[0_8px_24px_rgba(26,26,27,0.08)] transition-shadow duration-500 ${
              i === 0 ? "sm:col-span-2 aspect-video" : "aspect-square"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.img}
              alt={post.caption ?? ""}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1B]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 w-full p-4 flex items-center justify-between gap-3 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <p className="text-white font-medium truncate">{post.caption}</p>
              <div className="flex items-center gap-1.5 text-white bg-[#1A1A1B]/40 backdrop-blur-md px-3 py-1.5 rounded-full shrink-0">
                <Icon name="favorite" fill className="text-[18px]" />
                <span className="text-[13px]">{post.likes ?? 0}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function AboutPanel({ pet }: { pet: Pet }) {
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
              <span className="text-[#434840]">{k}</span>
              <span className="font-medium">{v}</span>
            </div>
          ))}
      </Card>
      {pet.bio && (
        <Card className="p-6">
          <p className="text-[18px] leading-[28px] text-[#434840]">{pet.bio}</p>
        </Card>
      )}
    </>
  );
}

function HealthCard({ pet }: { pet: Pet }) {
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
    <div className="flex items-start gap-4 p-4 bg-[#f6f3f4] rounded-2xl">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${green ? "bg-[#4a6741] text-[#c2e4b4]" : "bg-[#eae7e8] text-[#434840]"}`}
      >
        <Icon name={icon} />
      </div>
      <div className="min-w-0">
        <p className="text-[12px] text-[#434840] uppercase tracking-wider">
          {label}
        </p>
        <p className="text-[18px] leading-[26px] font-medium">{title}</p>
        {note && <p className="text-[12px] text-[#434840] mt-1">{note}</p>}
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
            className={`px-3 py-1 rounded-full text-[12px] font-semibold tracking-wider uppercase whitespace-nowrap ${ok ? "bg-[#334f2b]/10 text-[#334f2b]" : "bg-[#fe932c]/30 text-[#904d00]"}`}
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
            <p className="text-[#434840]">Медицинских данных пока нет.</p>
          )}
        </div>
        {pet.isOwner && (
          <button className="mt-4 w-full h-11 bg-white border border-[#E5E5E1] rounded-lg text-[13px] font-medium hover:bg-[#f6f3f4] transition-colors">
            Update health record
          </button>
        )}
      </div>
    </Card>
  );
}

function AchievementsCard({ pet }: { pet: Pet }) {
  const list = pet.achievements ?? [];
  return (
    <Card className="p-5">
      <h3 className="text-[22px] leading-[30px] font-semibold tracking-[-0.01em] flex items-center gap-2 mb-3">
        <Icon name="workspace_premium" fill className="text-[#fe932c]" />{" "}
        Achievements
      </h3>
      {list.length === 0 && (
        <p className="text-[#434840]">Достижений пока нет.</p>
      )}
      {list.map((a, i) => (
        <div
          key={i}
          className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-[#f6f3f4] transition-colors cursor-pointer"
        >
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform ${a.tone === "amber" ? "bg-gradient-to-br from-[#fe932c] to-[#904d00]" : "bg-gradient-to-br from-[#5f605e] to-[#474846]"}`}
          >
            <span className="text-2xl">{a.emoji ?? "🏅"}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold leading-snug">{a.title}</p>
            <p className="text-[12px] text-[#434840] flex items-center gap-1 mt-0.5">
              {a.verified && (
                <Icon
                  name="verified"
                  fill
                  className="text-[14px] text-[#334f2b]"
                />
              )}
              {a.note}
            </p>
          </div>
          <Icon
            name="chevron_right"
            className="text-[#434840] group-hover:text-[#334f2b] transition-colors"
          />
        </div>
      ))}
    </Card>
  );
}

function TraitsCard({ pet }: { pet: Pet }) {
  if (!pet.traits?.length) return null;
  return (
    <Card className="p-5">
      <h3 className="text-[13px] uppercase tracking-wider text-[#434840] mb-4 font-medium">
        Personality Traits
      </h3>
      <div className="flex flex-wrap gap-2">
        {pet.traits.map((t) => (
          <span
            key={t}
            className="px-4 py-2 bg-[#334f2b]/10 text-[#4a6741] rounded-full text-[13px] font-medium"
          >
            {t}
          </span>
        ))}
      </div>
    </Card>
  );
}

function EventsPanel({ pet }: { pet: Pet }) {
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
            <p className="text-[12px] text-[#434840]">{e.date}</p>
          </div>
        ))}
      </Card>
    </>
  );
}

/* ============ ГЛАВНЫЙ КОМПОНЕНТ ============ */
export default function PetProfile({ pet }: { pet: Pet }) {
  const [tab, setTab] = useState<TabId>("posts");
  const [following, setFollowing] = useState(false);
  const attention = pet.health?.status === "attention";

  return (
    <div className="bg-[#FAF9F6] text-[#1A1A1B] min-h-full">
      <Hero
        pet={pet}
        following={following}
        onFollow={() => setFollowing((f) => !f)}
      />

      {/* top-20 = высота вашего фиксированного хедера (80px). Поменяйте, если у вас другая */}
      <div className="sticky top-20 z-30 bg-[#FAF9F6]/85 backdrop-blur-xl border-b border-[#E5E5E1] mt-6">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 overflow-x-auto [scrollbar-width:none]">
          <nav className="flex items-center gap-8 min-w-max">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative py-4 text-[13px] uppercase tracking-wider flex items-center gap-2 transition-colors ${
                    active
                      ? "text-[#334f2b] font-semibold"
                      : "text-[#434840] font-medium hover:text-[#1A1A1B]"
                  }`}
                >
                  {t.label}
                  {t.id === "health" && attention && (
                    <span className="w-2 h-2 rounded-full bg-[#904d00]" />
                  )}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#334f2b] rounded-t-full" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          {tab === "posts" && <PostsGrid pet={pet} />}
          {tab === "about" && <AboutPanel pet={pet} />}
          {tab === "health" && <HealthCard pet={pet} />}
          {tab === "achievements" && <AchievementsCard pet={pet} />}
          {tab === "events" && <EventsPanel pet={pet} />}
        </div>
        <aside className="lg:col-span-4 space-y-4">
          {tab !== "health" && <HealthCard pet={pet} />}
          {tab !== "achievements" && <AchievementsCard pet={pet} />}
          <TraitsCard pet={pet} />
        </aside>
      </div>
    </div>
  );
}
