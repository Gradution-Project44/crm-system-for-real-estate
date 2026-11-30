import { SkeletonBox } from "./SkeletonBox";
import TableSkeleton from "./TableSkeleton";

interface IProps {
  fields?: number;
  tabs?: number;
}

const DetailsSkeleton = ({ fields = 5, tabs = 3 }: IProps) => {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#E6DFD3] bg-white p-6">
        <div className="flex items-center gap-3">
          <SkeletonBox className="h-7 w-56" />
          <SkeletonBox className="h-6 w-20 rounded-full" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
          {Array.from({ length: fields }).map((_, i) => (
            <div key={i} className="space-y-2">
              <SkeletonBox className="h-3 w-16" />
              <SkeletonBox className="h-4 w-32" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        {Array.from({ length: tabs }).map((_, i) => (
          <SkeletonBox key={i} className="h-9 w-28 rounded-lg" />
        ))}
      </div>

      <TableSkeleton columns={3} rows={4} />
    </div>
  );
};

export default DetailsSkeleton;
