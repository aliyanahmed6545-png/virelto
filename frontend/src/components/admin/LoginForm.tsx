"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Fields";
import { login } from "@/lib/actions/login";
import { PasswordInput } from "./PasswordInput";

export function LoginForm() {
  const [state, action, sending] = useActionState(login, { error: "", email: "" });
  return (
    <form action={action} className="grid gap-4">
      <Field id="login-email" label="Email">
        <Input id="login-email" name="email" type="email" autoComplete="username" defaultValue={state.email} required />
      </Field>
      <Field id="login-password" label="Password">
        <PasswordInput id="login-password" name="password" autoComplete="current-password" required />
      </Field>
      <Button type="submit" variant="blue" disabled={sending}>
        {sending ? "Checking..." : "Log in"}
      </Button>
      <p role="alert" className="text-[15px] text-bad empty:hidden">
        {state.error}
      </p>
    </form>
  );
}
