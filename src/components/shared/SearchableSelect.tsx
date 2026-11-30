import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../UI/popover";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "../UI/command";
import { normalizeText } from "@/lib/searchUtils";

export interface SearchableOption {
  value: string;
  label: string;
}

interface SearchableSelectProps {
  id: string;
  value: string;
  options: SearchableOption[];
  placeholder: string;
  className?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

const SearchableSelect = ({
  id,
  value,
  options,
  placeholder,
  className,
  onChange,
}: SearchableSelectProps) => {
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        type="button"
        id={id}
        role="combobox"
        aria-expanded={open}
        className={`${className} flex items-center justify-between text-left ${
          open ? "border-[#0B4F4A]/45 ring-4 ring-[#f4a20b]/20" : ""
        }`}
      >
        <span className={selected ? "" : "text-[#9CA3AF]"}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`size-4 text-[#6B7280] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="start"
        sideOffset={6}
        className="w-(--anchor-width) rounded-[10px] border border-[#E4DED3] bg-white p-1 shadow-[0_8px_24px_rgba(11,79,74,0.16)] ring-0"
      >
        <Command
          className="bg-transparent"
          filter={(_value, search, keywords) =>
            normalizeText(keywords?.join(" ") ?? "").includes(
              normalizeText(search),
            )
              ? 1
              : 0
          }
        >
          <CommandInput placeholder="Search..." />
          <CommandList className="max-h-60">
            <CommandEmpty>No results found.</CommandEmpty>
            {options.map((option) => (
              <CommandItem
                key={option.value}
                value={option.value}
                keywords={[option.label]}
                className="cursor-pointer rounded-md text-sm text-[#15302D] data-selected:bg-[#F1ECE3] data-selected:text-[#15302D]"
                onSelect={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                <Check
                  className={`size-4 text-[#0B4F4A] ${
                    option.value === value ? "opacity-100" : "opacity-0"
                  }`}
                />
                {option.label}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SearchableSelect;
