import { DateDisplay } from "../layout/DateDisplay";
import { UserMenu } from "../layout/UserMenu";
import SearchBar from "./SearchBar";

export function TopBar() {
  return (
    <div className="w-full bg-card dark:bg-gray-800 shadow-md">
      <header className="flex items-center justify-between px-6 py-3 ">
        <div>
          {/* SearchBar */}
          <SearchBar />
        </div>
        <div className="flex items-center gap-4">
          <DateDisplay />
          <UserMenu />
        </div>
      </header>
    </div>
  );
}
