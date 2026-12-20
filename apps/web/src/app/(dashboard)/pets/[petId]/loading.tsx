export default function Loading() {
  return <LoadingSkeleton />;
}

function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-label="Loading pet details">
      <div className="h-8 w-48 rounded bg-gray-200" />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="aspect-video rounded-lg bg-gray-200" />
        <div className="space-y-4">
          <div className="h-6 w-3/4 rounded bg-gray-200" />
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-5/6 rounded bg-gray-200" />
          <div className="h-10 w-32 rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
