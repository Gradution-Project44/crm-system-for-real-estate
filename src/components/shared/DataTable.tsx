import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/UI/table";
import type { IColumn } from "@/interfaces";
import type { ReactNode } from "react";

interface IProps<T> {
  columns: IColumn<T>[];
  data: T[];
  action?: (row: T) => ReactNode;
  highlightedId?: number | null;
}

const headClass =
  "h-auto px-6 bg-[#F6F3EE] text-left text-xs font-semibold uppercase tracking-[0.04em] text-[#52625F]";

const cellClass =
  "px-6 py-3.5 border-t border-[#E4DED3] max-w-[260px] truncate text-[#15302D]";

const DataTable = <T extends { id: number | string }>({
  columns,
  data,
  action,
  highlightedId,
}: IProps<T>) => {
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
            {data.map((row) => (
              <TableRow
                key={row.id}
                id={`row-${row.id}`}
                className={`border-0 hover:bg-[#F1ECE3] ${row.id === highlightedId ? "bg-[#F1ECE3]" : ""}`}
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
        <p className="mt-4 text-[#52625F]">
          Showing {data.length} of {data.length}
        </p>
      </div>
    </div>
  );
};

export default DataTable;
