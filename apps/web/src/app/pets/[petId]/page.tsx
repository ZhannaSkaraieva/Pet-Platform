import { notFound } from "next/navigation";
import PetProfile from "@/app/components/pets/PetProfile";
import { getPetById } from "@/seeds/pets";

export default async function PetPage({
  params,
}: {
  params: Promise<{ petId: string }>;
}) {
  const { petId } = await params;
  const pet = getPetById(petId);

  if (!pet) notFound();

  return <PetProfile pet={pet} />;
}
