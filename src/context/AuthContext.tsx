import type { IAuthContext } from "../interfaces";
import { createContext } from "react";

const AuthContext = createContext<IAuthContext>({
  session: null,
  loading: true,
});

export default AuthContext;