"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { FieldSeparator } from "@/components/ui/field";
import { signInSocial } from "@/lib/action/auth-action";

const formSchema = z.object({
  email: z.email(),
  password: z.string().min(4, "At least 4 characters"),
});

export default function LoginForm() {
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleSocialAuth = async (
    provider: "google" | "github" | "facebook",
  ) => {
    setIsLoading(true);
    await signInSocial(provider);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4">
      <Card className="w-full max-w-md shadow-xl border border-slate-200 rounded-2xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold tracking-tight">
            Welcome back
          </CardTitle>
          <CardDescription>Sign in to your admin dashboard</CardDescription>
        </CardHeader>

        <CardContent>
          <form
            id="login-form"
            onSubmit={form.handleSubmit(() => {})}
            className="space-y-5"
          >
            <FieldGroup className="space-y-4">
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Email</FieldLabel>
                    <Input
                      {...field}
                      placeholder="you@example.com"
                      className="h-11"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Password</FieldLabel>
                    <Input
                      {...field}
                      type="password"
                      placeholder="••••••••"
                      className="h-11"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-4">
          <Button
            className="w-full h-11 text-base font-medium"
            form="login-form"
          >
            Sign in
          </Button>

          <FieldSeparator>or continue with</FieldSeparator>

          <div className="flex flex-col gap-3 w-full">
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => handleSocialAuth("google")}
              className="w-full h-11 flex items-center gap-3"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5 h-5"
              />
              Continue with Google
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => handleSocialAuth("github")}
              className="w-full h-11 flex items-center gap-3"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5C5.73.5.75 5.62.75 12.06c0 5.14 3.44 9.5 8.21 11.04.6.12.82-.27.82-.58v-2.02c-3.34.75-4.04-1.63-4.04-1.63-.55-1.45-1.34-1.84-1.34-1.84-1.1-.77.08-.75.08-.75 1.22.09 1.86 1.28 1.86 1.28 1.08 1.89 2.84 1.34 3.53 1.03.11-.8.42-1.34.76-1.65-2.66-.31-5.47-1.37-5.47-6.11 0-1.35.47-2.45 1.24-3.31-.13-.31-.54-1.57.12-3.27 0 0 1.01-.33 3.3 1.26.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.29-1.59 3.3-1.26 3.3-1.26.66 1.7.25 2.96.12 3.27.77.86 1.24 1.96 1.24 3.31 0 4.75-2.81 5.8-5.48 6.11.43.38.82 1.12.82 2.26v3.35c0 .31.22.7.83.58A11.57 11.57 0 0023.25 12.06C23.25 5.62 18.27.5 12 .5z" />
              </svg>
              Continue with GitHub
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => handleSocialAuth("facebook")}
              className="w-full h-11 flex items-center gap-3"
            >
              <img
                src="https://img.icons8.com/color/48/facebook.png"
                className="w-5 h-5"
              />
              Continue with Facebook
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
