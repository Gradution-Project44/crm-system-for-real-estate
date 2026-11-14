import React, { useEffect, useRef, useState } from "react";
import { Input } from "../UI/input";
import type { IClient, IProperty } from "@/interfaces";
import { getClients, getProperties } from "@/api";
import { getResultPath, MIN_SEARCH_LENGTH, searchAll } from "@/lib/searchUtils";
import { House, Users } from "lucide-react";
import { Link } from "react-router";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clients, setClients] = useState<IClient[]>([]);
  const [properties, setProperties] = useState<IProperty[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);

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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setOpen(false);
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

  const handleSelect = () => {
    setOpen(false);
    setQuery("");
  };

  const results = searchAll(query, clients, properties);
  const showDropdown = open && query.trim().length >= MIN_SEARCH_LENGTH;

  return (
    <div ref={containerRef} className="relative">
      <Input
        type="text"
        placeholder="Search..."
        value={query}
        onKeyDown={handleKeyDown}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={handleFocus}
        className="w-90 border border-gray-400 rounded-md py-2 px-4 focus:outline-none focus:ring-3"
      />

      {showDropdown && (
        <div className="absolute left-0 top-full z-50 mt-1 w-full max-h-96 overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white shadow-lg">
          {loading && (
            <p className="px-3 py-3 text-sm text-gray-500">Loading...</p>
          )}
          {error && <p className="px-3 py-3 text-sm text-red-600">{error}</p>}

          {results.clients.length > 0 && (
            <>
              <p className="flex items-center gap-2 bg-[#F6F3EE] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <Users size={14} />
                Clients
              </p>
              <ul>
                {results.clients.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={getResultPath(item)}
                      onClick={handleSelect}
                      className="flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm hover:bg-[#F6F3EE]"
                    >
                      <span className="truncate font-medium text-gray-900">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-xs text-gray-500">
                        {item.subtitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {showDropdown && (
        <div className="absolute left-0 top-full z-50 mt-1 w-full max-h-96 overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white shadow-lg">
          {loading && (
            <p className="px-3 py-3 text-sm text-gray-500">Loading...</p>
          )}
          {error && <p className="px-3 py-3 text-sm text-red-600">{error}</p>}

          {results.properties.length > 0 && (
            <>
              <p className="flex items-center gap-2 bg-[#F6F3EE] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                <House size={14} />
                Properties
              </p>
              <ul>
                {results.properties.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={getResultPath(item)}
                      onClick={handleSelect}
                      className="flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm hover:bg-[#F6F3EE]"
                    >
                      <span className="truncate font-medium text-gray-900">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-xs text-gray-500">
                        {item.subtitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
