import { Pet } from "@/types/pet";
import { Empty } from "../ui/EmptyState";
import { Icon } from "../ui/Icon";

export function PostsGrid({ pet }: { pet: Pet }) {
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
        <button className="text-[13px] uppercase tracking-wider text-primary font-semibold hover:text-[#4a6741]">
          View all
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {posts.map((post, i) => (
          <div
            key={i}
            className={`group relative overflow-hidden rounded-[24px] bg-surface-container cursor-pointer border border-[#E5E5E1] hover:shadow-[0_8px_24px_rgba(26,26,27,0.08)] transition-shadow duration-500 ${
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
