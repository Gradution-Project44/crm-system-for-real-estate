import Navbar from "../Navbar";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="flex h-screen ">
      <div className="w-16 relative shrink-0">
        <Navbar />
      </div>
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
