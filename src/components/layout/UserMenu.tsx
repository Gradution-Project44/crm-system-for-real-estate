import {ChevronDown, LogOut} from "lucide-react"
import {DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuItem, DropdownMenuGroup} from "@/components/UI/dropdown-menu"
import { supabase } from "../../lib/supabaseClient"

const name = "Bassem"
const role = "Owner"
export function UserMenu() {
    return (
            <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                {name}
                    <ChevronDown className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-40" >
                    <DropdownMenuGroup>
                    <DropdownMenuLabel >
                        <div className="flex disabled:items-center gap-2">
                      <span className="user-menu__name">Signed in as</span>
                        <h2 className="font-bold" >{name}</h2>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuLabel className="rounded-lg bg-gray-300 px-2 py-1 text-sm text-gray-500 w-14 *:text-gray-500 underline">
                        {role}
                    </DropdownMenuLabel>

                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <LogOut className="size-4 rounded-lg" />
                        <button onClick={() => supabase.auth.signOut()}>Logout</button>
                    </DropdownMenuItem>
                </DropdownMenuContent >
            </DropdownMenu>
    )
}