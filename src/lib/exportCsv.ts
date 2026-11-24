import type { IColumn } from "@/interfaces";

export const escapeCsvValue = (value: string): string => {
  const needsQuotes = /[",\n\r]/.test(value);
  const escaped = value.replace(/"/g, '"');
  return needsQuotes ? `"${escaped}"` : value;
};

export const getCellValue = <T>(row: T, column: IColumn<T>): string => {
  if (column.exportValue) return column.exportValue(row);
  const value = row[column.key];
  return value === null || value === undefined ? "" : String(value);
};

export const buildCsv = <T>(columns: IColumn<T>[], data: T[]): string => {
  const header = columns.map((c) => escapeCsvValue(c.header)).join(",");
  const rows = data.map((row) =>
    columns.map((c) => escapeCsvValue(getCellValue(row, c))).join(","),
  );
  return [header, ...rows].join("\n");
};

export const downloadFile = (filename: string, content: string): void => {
  const blob = new Blob(["\uFEFF" + content], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
