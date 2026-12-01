import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";
import type { IColumn } from "@/interfaces";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type ReactNode } from "react";

interface IProps<T> {
  columns: IColumn<T>[];
  data: T[];
  action?: (row: T) => ReactNode;
  highlightedId?: number | null;
}

const PAGE_SIZE = 80;

const headClass =
  "h-auto px-6 bg-[#F6F3EE] text-left text-xs font-semibold uppercase tracking-[0.04em] text-[#52625F]";

const cellClass =
  "px-6 py-3.5 border-t border-[#E4DED3] max-w-[15rem] 2xl:max-w-[22rem] truncate text-[#15302D]";

const arrowClass =
  "inline-flex size-7 cursor-pointer items-center justify-center rounded-md border border-[#E4DED3] " +
  "text-[#52625F] transition-colors hover:bg-[#F1ECE3] " +
  "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

const DataTable = <T extends { id: number | string }>({
  columns,
  data,
  action,
  highlightedId,
}: IProps<T>) => {
  const highlightIndex =
    highlightedId != null
      ? data.findIndex((row) => row.id === highlightedId)
      : -1;
  const highlightPage =
    highlightIndex >= 0 ? Math.floor(highlightIndex / PAGE_SIZE) : null;

  const [page, setPage] = useState(highlightPage ?? 0);
  const [prevHighlightedId, setPrevHighlightedId] = useState(highlightedId);

  if (highlightedId !== prevHighlightedId) {
    setPrevHighlightedId(highlightedId);
    if (highlightPage !== null) setPage(highlightPage);
  }

  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages - 1);
  const start = currentPage * PAGE_SIZE;
  const visibleRows = data.slice(start, start + PAGE_SIZE);

  return (
    <div className="w-full">
      <div className="bg-white border border-[#E4DED3] rounded-xl p-6 [&>div]:-mx-6">
        <Table className="w-full min-w-160 text-sm">
          <TableHeader>
            <TableRow className="border-0 hover:bg-transparent">
              {columns.map((column) => (
                <TableHead key={String(column.key)} className={headClass}>
                  {column.header}
                </TableHead>
              ))}
              {action && <TableHead className={headClass}></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleRows.map((row) => (
              <TableRow
                key={row.id}
                id={`row-${row.id}`}
                className={`border-0 hover:bg-[#F1ECE3] ${row.id === highlightedId ? "row-highlight" : ""}`}
              >
                {columns.map((column) => (
                  <TableCell key={String(column.key)} className={cellClass}>
                    {column.render
                      ? column.render(row)
                      : ((row[column.key] as ReactNode) ?? "_")}
                  </TableCell>
                ))}
                {action && (
                  <TableCell className="px-6 py-3.5 border-t border-[#E4DED3] text-right">
                    <div className="flex justify-end gap-2">{action(row)}</div>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-4 flex items-center justify-between px-6 text-[#52625F]">
          <p>
            Showing {data.length === 0 ? 0 : start + 1}–
            {start + visibleRows.length} of {data.length}
          </p>

          {totalPages > 1 && (
            <div className="flex items-center gap-2 text-sm">
              <button
                type="button"
                className={arrowClass}
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 0}
                aria-label="Previous page"
              >
                <ChevronLeft className="size-4" />
              </button>
              <span>
                {currentPage + 1} / {totalPages}
              </span>
              <button
                type="button"
                className={arrowClass}
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages - 1}
                aria-label="Next page"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataTable;
