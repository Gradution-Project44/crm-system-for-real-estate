import { supabase } from "@/lib/supabaseClient";
import { useState } from "react";
import LoginForm from "./LoginForm";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
  return (
    <div>
      <LoginForm onLogin={handleLogin} loading={loading} error={error} />
    </div>
  );
};

export default Login;
