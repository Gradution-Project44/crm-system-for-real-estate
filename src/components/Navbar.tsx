import { supabase } from "@/lib/supabaseClient";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className="flex flex-col gap-2">
      <div>Logo</div>
      <ul>
        <li>
          <NavLink to="/">Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="/client">Clients</NavLink>
        </li>
        <li>
          <NavLink to="/propeties">Properties</NavLink>
        </li>
        <li>
          <NavLink to="/property-types">Property Types</NavLink>
        </li>
        <li>
          <NavLink to="/deals">Deals</NavLink>
        </li>
        <li>
          <NavLink to="/viewings">Viewings</NavLink>
        </li>
        <li>
          <NavLink to="/interactions">Interactions</NavLink>
        </li>
        <li>
          <NavLink to="/admins">Admins</NavLink>
        </li>
      </ul>
      <button onClick={() => supabase.auth.signOut()}>Logout</button>
    </nav>
  );
};

export default Navbar;
