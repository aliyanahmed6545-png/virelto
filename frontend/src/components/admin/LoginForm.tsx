"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Fields";

/** TODO (B4): connect this to the real login. It checks nothing and sends nothing now. */
export function LoginForm() {
  const [tried, setTried] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
      }}
      className="grid gap-4"
    >
      <Field id="login-email" label="Email">
        <Input id="login-email" type="email" autoComplete="username" required />
      </Field>
      <Field id="login-password" label="Password">
        <Input id="login-password" type="password" autoComplete="current-password" required />
      </Field>
      <Button type="submit" variant="blue">
        Log in
      </Button>
      <p role="status" className="text-[15px] text-muted">
        {tried ? "Login is not connected yet. It comes in module B4." : "Preview only: do not type a real password."}
      </p>
      <Link href="/admin" className="flex min-h-11 items-center justify-center font-bold text-deep underline underline-offset-4">
        Open the sample dashboard
      </Link>
    </form>
  );
}
