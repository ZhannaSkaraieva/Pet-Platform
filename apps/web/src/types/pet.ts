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
