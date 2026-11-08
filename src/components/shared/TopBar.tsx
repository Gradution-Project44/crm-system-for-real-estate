import { DateDisplay } from "../layout/DateDisplay";
import { UserMenu } from "../layout/UserMenu";
import { Input } from "../UI/input";

export function TopBar() {
  return (
    <div className="w-full bg-card dark:bg-gray-800 shadow-md">
      <header className="flex items-center justify-between px-6 py-3 ">
        <div>
          {/* SearchBar */}{" "}
          <Input
            type="text"
            placeholder="Search..."
            className="w-90 border border-gray-400 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-4">
          <DateDisplay />
          <UserMenu />
        </div>
      </header>
    </div>
  );
}
