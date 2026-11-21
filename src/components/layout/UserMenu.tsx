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

export function UserMenu() {
  const { admin } = useAuth();
  const adminName = admin?.full_name?.split(" ") ?? [];
  const adminRole = admin?.role;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg border border-[#cfc7b8] px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer">
        {adminName[0] ?? "User"}
        <ChevronDown className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className="flex items-center gap-2">
              <span>Signed in as</span>
              <span className="font-bold">{adminName[0] ?? "User"}</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuLabel className="text-muted-foreground">
            {adminRole}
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
