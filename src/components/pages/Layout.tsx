import { TopBar } from "../layout/TopBar";
import Navbar from "../layout/Navbar";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div>
      <TopBar />
      <Navbar />
      <Outlet />
    </div>
  );
};

export default RootLayout;
