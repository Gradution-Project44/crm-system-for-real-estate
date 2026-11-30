import logo from "@/assets/mawtin-dark-logo.svg";
import { Button } from "@/components/UI/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/UI/card";
import { Field, FieldGroup, FieldLabel } from "@/components/UI/field";
import { Input } from "@/components/UI/input";
import { useState } from "react";
import { Spinner } from "../UI/spinner";

type LoginFormProps = {
  onLogin: (email: string, password: string) => void;
  loading: boolean;
  error: string | null;
};

const LoginForm = ({ onLogin, loading, error }: LoginFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="flex min-h-dvh items-center justify-center p-4 sm:p-6 lg:p-10">
      <Card
        className="w-full max-w-md p-6 sm:p-10
        lg:max-w-120 lg:p-15
        2xl:max-w-140
        min-[2000px]:max-w-170 min-[2000px]:p-20"
      >
        <CardHeader className="text-left">
          <img
            src={logo}
            alt="Mawtin Estates"
            className="h-auto w-32 pb-2 sm:w-36 2xl:w-44 min-[2000px]:w-56"
          />

          <CardTitle className="text-2xl font-bold 2xl:text-3xl min-[2000px]:text-4xl">
            Sign in
          </CardTitle>
          <CardDescription className="text-sm 2xl:text-base min-[2000px]:text-lg">
            Access is by invitation only. Contact your administrator
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Field>
              <Field className="mt-2">
                {error && <p className="text-red-600">{error}</p>}
                <Button
                  type="submit"
                  disabled={loading}
                  className="p-3 cursor-pointer bg-[#0B4F4A]"
                >
                  {loading && <Spinner />}
                  {loading ? "Signing in..." : "Login"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginForm;
