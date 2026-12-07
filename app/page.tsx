import { Composer } from "@/components/home/Composer";
import { FeedHeader } from "@/components/home/FeedHeader";
import { PostCard } from "@/components/home/PostCard";
import { Sidebar } from "@/components/home/Sidebar";
import { posts } from "@/data/mock/posts";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#F6ECDF]">
      <Sidebar />
      <main className="h-screen min-w-0 flex-1 overflow-y-auto pt-[60px] md:pt-0">
        <div className="mx-auto w-full max-w-[760px] px-[40px] py-[34px] pb-[80px]">
          <FeedHeader />
          <Composer />
          <div className="mb-3.5 flex items-center gap-[14px]">
            <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-[#8A7C6D]">
              PUBLICADO HOY
            </span>
            <span className="h-px flex-1 bg-[#E7DAC8]" />
          </div>
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
