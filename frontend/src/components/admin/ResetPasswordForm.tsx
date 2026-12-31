"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Fields";
import { requestCode, resetPassword } from "@/lib/actions/reset-password";
import { MIN_PASSWORD } from "@/lib/validation/login";
import { PasswordInput } from "./PasswordInput";

/** Step 1 asks for the email address. Step 2 asks for the code from the email and a new password. */
export function ResetPasswordForm() {
  const [asked, ask, asking] = useActionState(requestCode, { email: "", error: "", round: 0 });

  if (!asked.email) {
    return (
      <form action={ask} className="grid gap-4">
        <p className="text-muted">Type the email address you log in with. We send a code to it.</p>
        <Field id="reset-email" label="Email">
          <Input id="reset-email" name="email" type="email" autoComplete="username" required />
        </Field>
        <Button type="submit" variant="blue" disabled={asking}>
          {asking ? "Please wait..." : "Send the code"}
        </Button>
        <ErrorText>{asked.error}</ErrorText>
      </form>
    );
  }

  return (
    <div className="grid gap-4">
      <p role="status">
        If <b className="[overflow-wrap:anywhere]">{asked.email}</b> is the admin address, {asked.round > 1 ? "a new code" : "a code"} is on its way. It works for 10
        minutes. Check the spam folder too.
      </p>
      {/* The key clears the old code and its error when a new code is asked for. */}
      <CodeForm key={asked.round} email={asked.email} />
      <form action={ask}>
        <input type="hidden" name="email" value={asked.email} />
        <button type="submit" disabled={asking} className="min-h-11 font-bold text-deep underline underline-offset-4">
          {asking ? "Please wait..." : "Send a new code"}
        </button>
      </form>
    </div>
  );
}

function CodeForm({ email }: { email: string }) {
  const [error, reset, saving] = useActionState(resetPassword, "");
  return (
    <form action={reset} className="grid gap-4">
      <input type="hidden" name="email" value={email} />
      <Field id="reset-code" label="Code from the email">
        <Input id="reset-code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required />
      </Field>
      <Field id="reset-password" label="New password" hint={`At least ${MIN_PASSWORD} characters.`}>
        <PasswordInput id="reset-password" name="password" autoComplete="new-password" required />
      </Field>
      <Field id="reset-again" label="New password again">
        <PasswordInput id="reset-again" name="again" autoComplete="new-password" required />
      </Field>
      <Button type="submit" variant="blue" disabled={saving}>
        {saving ? "Please wait..." : "Save the new password"}
      </Button>
      <ErrorText>{error}</ErrorText>
    </form>
  );
}

function ErrorText({ children }: { children: string }) {
  return (
    <p role="alert" className="text-[15px] text-bad empty:hidden">
      {children}
    </p>
  );
}
