"use client";

import { Pet } from "@/types/pet";
import { useState } from "react";
import { Pethero } from "./sections/PetHero";
import { PetTabs, TabId } from "./sections/PetTabs";
import { PostsGrid } from "./sections/PostsGrid";
import { AboutPanel } from "./sections/AboutPanel";
import { HealthCard } from "./cards/HealthCard";
import { AchievementsCard } from "./cards/AchievementsCard";
import { EventsPanel } from "./sections/EventsPanel";
import { TraitsCard } from "./cards/TraitsCard";

export default function PetProfile({ pet }: { pet: Pet }) {
  const [tab, setTab] = useState<TabId>("posts");
  const [following, setFollowing] = useState(false);
  const attention = pet.health?.status === "attention";

  return (
    <div className="bg-[#FAF9F6] text-[#1A1A1B] min-h-full">
      <Pethero
        pet={pet}
        following={following}
        onFollow={() => setFollowing((f) => !f)}
      />

      {/* top-20 = высота вашего фиксированного хедера (80px). Поменяйте, если у вас другая */}
      <PetTabs
        tab={tab}
        onChange={setTab}
        healthAttention={pet.health?.status === "attention"}
      />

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
