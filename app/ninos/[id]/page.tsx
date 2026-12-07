import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { IconChevronLeft } from "@/components/shared/icons";
import { Sidebar } from "@/components/home/Sidebar";
import { ChildProfile } from "@/components/ninos/ChildProfile";
import { ParentsCard } from "@/components/ninos/ParentsCard";
import { children } from "@/data/mock/children";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return children.map((child) => ({ id: child.id }));
}

function ChildProfileSkeleton() {
  return (
    <div className="flex items-start gap-[26px] flex-wrap">
      <div className="flex min-w-[300px] flex-1 flex-col gap-[18px]">
        <div className="h-[84px] w-[84px] rounded-full bg-[#EFE3D2]" />
        <div className="h-[90px] rounded-[16px] bg-[#EFE3D2]" />
        <div className="h-[110px] rounded-[16px] bg-[#EFE3D2]" />
      </div>
      <div className="w-[300px] flex-none rounded-[16px] bg-[#EFE3D2] p-[18px]">
        <div className="h-[130px]" />
      </div>
    </div>
  );
}

async function ChildProfileContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const child = children.find((item) => item.id === id);

  if (!child) {
    notFound();
  }

  return (
    <div className="flex items-start gap-[26px] flex-wrap">
      <ChildProfile child={child} />
      <ParentsCard child={child} />
    </div>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <div className="flex min-h-screen bg-[#F6ECDF]">
      <Sidebar />
      <main className="h-screen min-w-0 flex-1 overflow-y-auto pt-[60px] md:pt-0">
        <div className="mx-auto w-full max-w-[820px] px-[40px] pb-[80px] pt-[34px]">
          <Link
            href="/ninos"
            className="mb-[20px] flex items-center gap-[7px] font-bold text-[#94887B]"
          >
            <IconChevronLeft className="h-[18px] w-[18px]" />
            Volver a Niños
          </Link>
          <Suspense fallback={<ChildProfileSkeleton />}>
            <ChildProfileContent params={params} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
