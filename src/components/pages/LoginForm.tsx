import logo from "@/assets/mawtin-logo.svg";

import { Button } from "@/components/UI/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/UI/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/UI/field";
import { Input } from "@/components/UI/input";
import { useState } from "react";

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
    <div className={"flex flex-col gap-6 p-10 "}>
      <Card className="flex p-15 max-w-120 mx-auto w-full">
        <CardHeader className="text-left">
          <img
            src={logo}
            alt="Mawtin Estates"
            width={150}
            height={150}
            className="pb-2"
          />

          <CardTitle className="text-2xl font-bold">Sign in</CardTitle>
          <CardDescription className="text-[14px]">
            Access is by invitation only. Contact your administrator
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field></Field>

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
              <Field>
                {error && <p>{error}</p>}
                <Button
                  type="submit"
                  disabled={loading}
                  className={"p-3 bg-[#0B4F4A]"}
                >
                  {loading ? "Singing in..." : "Login"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
};

export default LoginForm;
