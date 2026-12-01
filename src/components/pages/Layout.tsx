import { TopBar } from "../shared/TopBar";
import Navbar from "../shared/Navbar";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="flex h-screen">
      <div className="relative w-16 shrink-0">
        <Navbar />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl p-8 max-[900px]:p-5 2xl:max-w-none 2xl:p-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default RootLayout;
