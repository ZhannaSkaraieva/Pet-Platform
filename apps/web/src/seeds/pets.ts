import type { Pet } from "@/types/pet";

export const pets: Pet[] = [
  {
    id: "1",
    name: "Luna",
    breed: "Golden Retriever",
    sex: "female",
    age: "3 years",
    city: "Odesa",
    isOwner: true,
    traits: ["Playful", "Friendly"],
  },
];

export const getPetById = (id: string) => pets.find((p) => p.id === id);
