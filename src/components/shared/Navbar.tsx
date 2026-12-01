import markLogo from "@/assets/mawtin-mark.svg";
import fullLogo from "@/assets/mawtin-logo.svg";
import {
  BriefcaseBusiness,
  Eye,
  House,
  LayoutDashboard,
  MessageSquare,
  Shield,
  Sparkle,
  Tag,
  Users,
} from "lucide-react";
import { NavLink } from "react-router";
import useAuth from "@/context/useAuth";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 px-3.5 py-2 rounded-lg whitespace-nowrap hover:bg-white/10 ${isActive ? "bg-white/15 font-semibold shadow-[inset_3px_0_0_#C8793B]" : ""}`;

const labelClass =
  "opacity-0 group-hover:opacity-100 transition-opacity duration-200";

const Navbar = () => {
  const { isOwner } = useAuth();

  return (
    <nav className="flex flex-col gap-2 bg-[#0B4F4A] absolute w-16 z-50 text-[#F6F3EE] inset-y-0 left-0 overflow-hidden hover:w-55 transition-all duration-200 group">
      <div className="relative h-16 shrink-0">
        <img
          src={markLogo}
          alt="Mawtin"
          className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 object-contain opacity-100 group-hover:opacity-0 transition-opacity duration-200"
        />
        <img
          src={fullLogo}
          alt="Mawtin"
          className="absolute left-3 top-1/2 h-10 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        />
      </div>
      <ul className="mx-2 flex flex-col gap-1">
        <li>
          <NavLink to="/" end className={navLinkClass}>
            <LayoutDashboard className="size-5 shrink-0" />
            <span className={labelClass}>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/clients" className={navLinkClass}>
            <Users className="size-5 shrink-0" />{" "}
            <span className={labelClass}>Clients</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/properties" className={navLinkClass}>
            <House className="size-5 shrink-0" />{" "}
            <span className={labelClass}>Properties</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/property-types" className={navLinkClass}>
            <Tag className="size-5 shrink-0" />{" "}
            <span className={labelClass}>Propery Type</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/deals" className={navLinkClass}>
            <BriefcaseBusiness className="size-5 shrink-0" />{" "}
            <span className={labelClass}>Deals</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/viewings" className={navLinkClass}>
            <Eye className="size-5 shrink-0" />{" "}
            <span className={labelClass}>Viewings</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/interactions" className={navLinkClass}>
            <MessageSquare className="size-5 shrink-0" />{" "}
            <span className={labelClass}>Interactions</span>
          </NavLink>
        </li>
        {isOwner && (
          <li>
            <NavLink to="/admins" className={navLinkClass}>
              <Shield className="size-5 shrink-0" />{" "}
              <span className={labelClass}>Admins</span>
            </NavLink>
          </li>
        )}
        <li aria-hidden="true" className="my-3">
          <div className="border-t border-[#F6F3EE]/30" />
        </li>
        <li>
          <NavLink to="/assistant" className={navLinkClass}>
            <Sparkle className="size-5 shrink-0" />{" "}
            <span className={labelClass}>AI Assistant</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
