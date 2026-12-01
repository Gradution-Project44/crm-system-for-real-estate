import DashboardSkeleton from "./DashboardSkeleton";
import { SkeletonBox } from "./SkeletonBox";

export function RootSkeleton() {
  return (
    <div className="flex h-screen bg-[#F6F3EE]">
      <div className="flex w-16 shrink-0 flex-col items-center gap-4 bg-[#0B4F4A] py-5">
        <div className="h-8 w-8 animate-pulse rounded-md bg-white/20" />
        <div className="mt-4 flex flex-col gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-5 w-5 animate-pulse rounded bg-white/15"
            />
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 items-center justify-between border-b border-[#E6DFD3] bg-white px-6">
          <SkeletonBox className="h-9 w-72" />
          <div className="flex items-center gap-4">
            <SkeletonBox className="h-4 w-24" />
            <SkeletonBox className="h-8 w-8 rounded-full" />
          </div>
        </div>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl space-y-6 p-8 2xl:max-w-none 2xl:p-10">
            <div className="space-y-2">
              <SkeletonBox className="h-7 w-48" />
              <SkeletonBox className="h-4 w-72" />
            </div>
            <DashboardSkeleton />
          </div>
        </main>
      </div>
    </div>
  );
}
