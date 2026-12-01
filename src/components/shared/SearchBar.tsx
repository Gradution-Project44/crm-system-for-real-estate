import React, { useEffect, useRef, useState } from "react";
import { Input } from "../UI/input";
import type { IClient, IProperty, ISearchResult } from "@/interfaces";
import { getClients, getProperties } from "@/api";
import {
  getResultPath,
  MIN_SEARCH_LENGTH,
  SEARCH_PAGE_SIZE,
  searchAll,
} from "@/lib/searchUtils";
import { House, Users } from "lucide-react";
import { Link, useNavigate } from "react-router";

const keyOf = (r: ISearchResult) => `${r.type}-${r.id}`;

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clients, setClients] = useState<IClient[]>([]);
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [visibleCount, setVisibleCount] = useState(SEARCH_PAGE_SIZE);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const results = searchAll(query, clients, properties);
  const showDropdown = open && query.trim().length >= MIN_SEARCH_LENGTH;

  const visibleClients = results.clients.slice(0, visibleCount);
  const visibleProperties = results.properties.slice(0, visibleCount);
  const flat = [...visibleClients, ...visibleProperties];

  const hasMore =
    results.clients.length > visibleCount ||
    results.properties.length > visibleCount;

  useEffect(() => {
    if (!activeKey) return;
    containerRef.current
      ?.querySelector(`[data-key="${activeKey}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeKey]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      setActiveKey(null);
      return;
    }

    if (!showDropdown || flat.length === 0) return;

    const currentIndex = flat.findIndex((r) => keyOf(r) === activeKey);

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const nextIndex =
        e.key === "ArrowDown"
          ? Math.min(currentIndex + 1, flat.length - 1)
          : Math.max(currentIndex - 1, 0);
      const next = flat[nextIndex];
      setActiveKey(keyOf(next));

      const group = next.type === "client" ? visibleClients : visibleProperties;
      const total =
        next.type === "client"
          ? results.clients.length
          : results.properties.length;
      if (next === group[group.length - 1] && total > visibleCount) {
        setVisibleCount((c) => c + SEARCH_PAGE_SIZE);
      }
      return;
    }

    if (e.key === "Enter" && currentIndex >= 0) {
      e.preventDefault();
      navigate(getResultPath(flat[currentIndex]));
      handleSelect();
    }
  };

  const handleFocus = async () => {
    setOpen(true);
    setLoading(true);
    setError(null);
    try {
      const [c, p] = await Promise.all([getClients(), getProperties()]);
      setClients(c);
      setProperties(p);
    } catch {
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  function handleSelect() {
    setOpen(false);
    setQuery("");
    setVisibleCount(SEARCH_PAGE_SIZE);
    setActiveKey(null);
  }

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (!hasMore) return;
    const el = e.currentTarget;
    const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 40;
    if (nearBottom) setVisibleCount((c) => c + SEARCH_PAGE_SIZE);
  };

  const linkClass = (item: ISearchResult) =>
    `flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm transition-colors animate-in fade-in-0 duration-200 ${
      keyOf(item) === activeKey ? "bg-[#F6F3EE]" : "hover:bg-[#F6F3EE]"
    }`;

  const renderItem = (item: ISearchResult) => (
    <li key={keyOf(item)}>
      <Link
        to={getResultPath(item)}
        data-key={keyOf(item)}
        onClick={handleSelect}
        onMouseMove={() => setActiveKey(keyOf(item))}
        className={linkClass(item)}
      >
        <span className="truncate font-medium text-gray-900">{item.title}</span>
        <span className="shrink-0 text-xs text-gray-500">{item.subtitle}</span>
      </Link>
    </li>
  );

  return (
    <div ref={containerRef} className="relative">
      <Input
        type="text"
        placeholder="Search by name, phone, title or address..."
        value={query}
        onKeyDown={handleKeyDown}
        onChange={(e) => {
          setQuery(e.target.value);
          setVisibleCount(SEARCH_PAGE_SIZE);
          setActiveKey(null);
          setOpen(true);
        }}
        onFocus={handleFocus}
        className="w-90 2xl:w-110 border border-gray-400 rounded-md py-2 px-4 focus:outline-none focus:ring-3"
      />

      {showDropdown && (
        <div
          onScroll={handleScroll}
          className="absolute left-0 top-full z-50 mt-1 w-full max-h-80 overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white shadow-lg animate-in fade-in-0 slide-in-from-top-1 duration-200"
        >
          {loading && (
            <p className="px-3 py-3 text-sm text-gray-500">Loading...</p>
          )}
          {error && <p className="px-3 py-3 text-sm text-red-600">{error}</p>}

          {visibleClients.length > 0 && (
            <>
              <p className="flex items-center gap-2 bg-[#F6F3EE] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <Users size={14} />
                Clients
              </p>
              <ul>{visibleClients.map(renderItem)}</ul>
            </>
          )}

          {visibleProperties.length > 0 && (
            <>
              <p className="flex items-center gap-2 bg-[#F6F3EE] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <House size={14} />
                Properties
              </p>
              <ul>{visibleProperties.map(renderItem)}</ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
