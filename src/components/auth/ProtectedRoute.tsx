import useAuth from "@/context/useAuth";
import type { ReactNode } from "react";
import { Navigate } from "react-router";

interface IProps {
  redirectPath: string;
  children: ReactNode;
}

const ProtectedRoute = ({ redirectPath, children }: IProps) => {
  const { session, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!session) return <Navigate to={redirectPath} replace />;
  return children;
};

export default ProtectedRoute;
