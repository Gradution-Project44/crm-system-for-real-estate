import useAuth from "@/context/useAuth";
import { Navigate } from "react-router";

const OwnerRoute = ({ children }: { children: React.ReactNode }) => {
  const { isOwner } = useAuth();
  if (!isOwner) return <Navigate to="/" replace />;

  return <>{children}</>;
};

export default OwnerRoute;
