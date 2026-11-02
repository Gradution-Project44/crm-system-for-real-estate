import { supabase } from "@/lib/supabaseClient";
import { useState } from "react";
import LoginForm from "./LoginForm";
import useAuth from "@/context/useAuth";
import { Navigate } from "react-router";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { session } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
  };

  if (session) return <Navigate to="/" replace />;

  return (
    <div>
      <LoginForm onLogin={handleLogin} loading={loading} error={error} />
    </div>
  );
};

export default Login;
