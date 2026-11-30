import { ChevronDown, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuGroup,
} from "@/components/UI/dropdown-menu";
import { supabase } from "../../lib/supabaseClient";
import useAuth from "@/context/useAuth";
import { StatusBadge } from "../shared/StatusBadge";
import { useState } from "react";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const { admin } = useAuth();
  const adminName = admin?.full_name?.split(" ") ?? [];
  const adminRole = admin?.role;

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#cfc7b8] bg-white px-3 py-2 text-sm
    shadow-[0_1px_4px_rgba(11,79,74,0.18)]
    transition-all duration-200
    hover:scale-[1.03] hover:shadow-[0_3px_10px_rgba(11,79,74,0.22)]"
      >
        <div className="font-bold text-[#0B4F4A]">{adminName[0] ?? "User"}</div>
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-40 shadow-[0_8px_24px_rgba(11,79,74,0.16)]"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className="flex items-center gap-2">
              <span>Signed in as</span>
              <span className="font-bold text-[#0B4F4A]">
                {adminName[0] ?? "User"}
              </span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuLabel className="text-muted-foreground">
            <StatusBadge value={adminRole} />
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="bg-gray-100 hover:bg-gray-200 text-red-700 cursor-pointer"
          onClick={() => supabase.auth.signOut()}
        >
          <LogOut className="size-4 rounded-lg" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
