import { Avatar } from "@/components/shared/Avatar";
import { IconComment, IconHeart, IconMegaphone, IconPhoto } from "@/components/shared/icons";
import { STATUS_STYLES, StatusPill } from "@/components/shared/StatusPill";
import type { Post } from "@/data/mock/posts";
import Link from "next/link";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const status = STATUS_STYLES[post.type];

  return (
    <article className="rounded-[20px] border border-[#ECE0D0] bg-[#FFFDF9] px-[22px] py-[20px] shadow-[0_4px_16px_-12px_rgba(120,90,60,0.5)]">
      <div className="mb-3.5 flex items-center gap-3">
        {post.type === "anuncio" ? (
          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#CCD8F4] text-[#4E72C8]">
            <IconMegaphone className="h-[20px] w-[20px]" />
          </div>
        ) : (
          <Avatar
            initials={post.author.initials}
            bg={post.author.avatarBg}
            color={post.author.avatarColor}
            size="md"
            fontSize={17}
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="font-fredoka text-[16.5px] font-semibold text-[#3F362E]">
            {post.author.name}
          </div>
          <div className="text-[12.5px] text-[#A89A8B]">{post.time}</div>
        </div>
        <StatusPill
          label={status.label}
          dotColor={status.dotColor}
          bg={status.bg}
          color={status.color}
        />
      </div>

      <div className="mb-[10px] text-[12.5px] text-[#A89A8B]">Para: {post.recipients}</div>

      <p className="mt-[10px] mb-0 text-[15.5px] leading-[1.55] text-[#4A4038]">
        {post.content}
      </p>

      {post.photo && (
        <Link
          href="/foto"
          className="mt-[14px] mb-0 flex h-[200px] flex-col items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-dashed border-[#DBCDBA] bg-[#F4ECE1] text-[#B0A290]"
        >
          <IconPhoto className="h-[30px] w-[30px]" />
          <span className="text-[13.5px] text-[#B0A290]">{post.photo.label}</span>
        </Link>
      )}

      <div className="mt-[16px] flex items-center gap-[18px] border-t border-[#F0E6D8] pt-[14px]">
        <span className="flex items-center gap-[7px] text-[#E0654A] font-bold text-[14px]">
          <IconHeart className="h-[19px] w-[19px]" />
          {post.likes}
        </span>
        <Link
          href={`/detalle-publicacion/${post.id}`}
          className="flex items-center gap-[7px] text-[#94887B] font-bold text-[14px]"
        >
          <IconComment className="h-[18px] w-[18px]" />
          {post.comments}
        </Link>
        <span className="flex-1" />
        <Link href="/crear-publicacion" className="text-[#C5503A] font-extrabold text-[14px]">
          Editar
        </Link>
      </div>
    </article>
  );
}
