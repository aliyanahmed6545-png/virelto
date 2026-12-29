"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactRequest } from "@/lib/validation/requests";
import { FormField, formGrid, SendButton } from "./FormParts";

export function ContactForm({ onSend }: { onSend: (data: ContactRequest) => Promise<void> }) {
  // Errors first appear on send, then clear while typing. Checking when a field
  // loses focus would move the page just as the visitor clicks the send button.
  const { register, handleSubmit, formState } = useForm<ContactRequest>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", company: "", subject: "", message: "" },
  });
  const field = { register, errors: formState.errors };

  return (
    <form noValidate onSubmit={handleSubmit(onSend)} className={formGrid}>
      <FormField {...field} name="name" label="Name" autoComplete="name" />
      <FormField {...field} name="company" label="Company" autoComplete="organization" optional />
      <FormField {...field} name="email" label="Email" type="email" autoComplete="email" />
      <FormField {...field} name="phone" label="Phone" type="tel" autoComplete="tel" />
      <FormField {...field} name="subject" label="Subject" wide />
      <FormField {...field} name="message" label="Message" type="textarea" wide />
      <SendButton sending={formState.isSubmitting}>Send inquiry</SendButton>
    </form>
  );
}
