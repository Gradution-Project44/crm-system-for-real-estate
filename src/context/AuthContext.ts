import type { IAuthContext } from "@/interfaces";
import { createContext } from "react";

const AuthContext = createContext<IAuthContext>({
  session: null,
  loading: true,
  admin: null,
  isOwner: false,
});

export default AuthContext;
