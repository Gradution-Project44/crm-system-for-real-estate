import type { IClient, IProperty, ISearchResult } from "@/interfaces";

export const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F]/g, "")
    .replace(/[\u0640]/g, "")
    .replace(/[آإأ]/g, "ا")
    .replace(/[ه]]/g, "ة")
    .replace(/[ى]]/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
};

export const convertArabicDigits = (text: string): string =>
  text.replace(/[\u0660-\u0669]/g, (digit) =>
    String(digit.charCodeAt(0) - 0x0660),
  );

const MIN_LENGTH = 2;
const MAX_RESULTS = 5;

const prepare = (text: string | null | undefined): string =>
  normalizeText(convertArabicDigits(text ?? ""));

const matches = (
  query: string,
  fields: (string | null | undefined)[],
): boolean => fields.some((field) => prepare(field).includes(query));

export const searchAll = (
  query: string,
  clients: IClient[],
  properties: IProperty[],
) => {
  const q = prepare(query);

  if (q.length < MIN_LENGTH) return { clients: [], properties: [] };

  const clientResults = clients
    .filter((c) => matches(q, [c.full_name, c.phone, c.email]))
    .slice(0, MAX_RESULTS)
    .map(
      (c): ISearchResult => ({
        id: c.id,
        type: "client",
        title: c.full_name,
        subtitle: c.phone ?? "",
      }),
    );

  const propertyResults = properties
    .filter((p) => matches(q, [p.title, p.address, p.type?.name]))
    .slice(0, MAX_RESULTS)
    .map(
      (p): ISearchResult => ({
        id: p.id,
        type: "property",
        title: p.title,
        subtitle: p.address ?? "",
      }),
    );

  return { clients: clientResults, properties: propertyResults };
};

export const MIN_SEARCH_LENGTH = 2;

const RESULT_PATHS: Record<ISearchResult["type"], string> = {
  client: "/clients",
  property: "/properties",
};

export const getResultPath = (result: ISearchResult): string =>
  `${RESULT_PATHS[result.type]}?highlight=${result.id}`;
