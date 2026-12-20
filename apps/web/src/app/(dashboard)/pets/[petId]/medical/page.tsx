// pets/[petId]/medical/page.tsx
export default async function PetMedicalPage({
  params,
}: {
  params: Promise<{ petId: string }>;
}) {
  const { petId } = await params;
  return <div>Medical records for pet {petId}</div>;
}
