"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, type RefObject } from "react";
import { useForm } from "react-hook-form";
import { demoSchema, NOT_SURE, TIMES, type DemoRequest } from "@/lib/validation/requests";
import { FormField, formGrid, SendButton } from "./FormParts";
import { SpamTrap } from "./SpamTrap";
import type { Interest } from "./RequestForms";

interface DemoFormProps {
  interests: Interest[];
  trapRef: RefObject<HTMLInputElement | null>;
  onSend: (data: DemoRequest) => Promise<void>;
}

export function DemoForm({ interests, trapRef, onSend }: DemoFormProps) {
  const { register, handleSubmit, formState, setValue } = useForm<DemoRequest>({
    resolver: zodResolver(demoSchema),
    defaultValues: {
      name: "", email: "", phone: "", company: "", country: "", interest: NOT_SURE, time: "Any time", message: "",
    },
  });
  const field = { register, errors: formState.errors };

  // /request-demo?interest=power-dialer chooses that product. An item that is not
  // in the list, such as a feature, goes into the message.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("interest");
    if (!slug) return;
    const match = interests.find((item) => item.slug === slug);
    if (match) setValue("interest", match.name);
    else if (/^[a-z0-9-]{1,60}$/.test(slug)) {
      setValue("message", `I would like to know more about ${slug.replaceAll("-", " ")}.`);
    }
  }, [interests, setValue]);

  return (
    <form noValidate onSubmit={handleSubmit(onSend)} className={formGrid}>
      <SpamTrap inputRef={trapRef} />
      <FormField {...field} name="name" label="Name" autoComplete="name" />
      <FormField {...field} name="company" label="Company" autoComplete="organization" optional />
      <FormField {...field} name="email" label="Email" type="email" autoComplete="email" />
      <FormField {...field} name="phone" label="Phone" type="tel" autoComplete="tel" />
      <FormField {...field} name="country" label="Country" autoComplete="country-name" />
      <FormField {...field} name="time" label="Best time to reach you" options={TIMES} />
      <FormField {...field} name="interest" label="What are you interested in?" options={[NOT_SURE, ...interests.map((item) => item.name)]} wide />
      <FormField {...field} name="message" label="Message" type="textarea" optional wide />
      <SendButton sending={formState.isSubmitting}>Request a demo</SendButton>
    </form>
  );
}
