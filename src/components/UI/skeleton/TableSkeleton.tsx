import { SkeletonBox } from "./SkeletonBox";

interface IProps {
  columns?: number;
  rows?: number;
}

const TableSkeleton = ({ columns = 5, rows = 8 }: IProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6DFD3] bg-white">
      <div className="flex gap-6 border-b border-[#E6DFD3] bg-[#FAF8F4] px-4 py-3">
        {Array.from({ length: columns }).map((_, i) => (
          <SkeletonBox key={i} className="h-3 flex-1" />
        ))}
      </div>

      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="flex gap-6 border-b border-[#EFE9DF] px-4 py-4 last:border-b-0"
        >
          {Array.from({ length: columns }).map((_, c) => (
            <SkeletonBox key={c} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
};

export default TableSkeleton;
