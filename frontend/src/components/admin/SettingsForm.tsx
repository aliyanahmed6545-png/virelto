"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Fields";
import type { SiteSettings } from "@/types/content";
import { useToast } from "./Toast";

const link = z.string().trim().refine((value) => !value || /^https:\/\/\S+\.\S+$/.test(value), "Start the address with https://");

const schema = z.object({
  companyName: z.string().trim().min(1, "Enter the company name."),
  whatsapp: z.string().trim().refine((value) => !value || /^\d{8,15}$/.test(value), "Use digits only, country code first."),
  phone: z.string().trim(),
  email: z.string().trim().refine((value) => !value || z.email().safeParse(value).success, "Check the email address."),
  address: z.string().trim(),
  facebook: link,
  linkedin: link,
  footerText: z.string().trim().min(1, "Enter the footer text."),
  seoTitle: z.string().trim().max(60, "Use 60 characters or fewer."),
  seoDescription: z.string().trim().max(160, "Use 160 characters or fewer."),
});

type Values = z.infer<typeof schema>;

const GROUPS: { title: string; fields: { name: keyof Values; label: string; hint?: string; long?: boolean }[] }[] = [
  {
    title: "Company",
    fields: [
      { name: "companyName", label: "Company name" },
      { name: "whatsapp", label: "WhatsApp number", hint: "Digits only, country code first" },
      { name: "phone", label: "Phone" },
      { name: "email", label: "Email" },
      { name: "address", label: "Address", long: true },
    ],
  },
  { title: "Social links", fields: [{ name: "facebook", label: "Facebook" }, { name: "linkedin", label: "LinkedIn" }] },
  { title: "Footer", fields: [{ name: "footerText", label: "Footer text", long: true }] },
  {
    title: "Search engines",
    fields: [
      { name: "seoTitle", label: "Default page title", hint: "Up to 60 characters" },
      { name: "seoDescription", label: "Default description", hint: "Up to 160 characters", long: true },
    ],
  },
];

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const toast = useToast();
  const social = (name: string) => settings.social.find((item) => item.name === name)?.url ?? "";
  const { register, handleSubmit, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      companyName: settings.companyName,
      whatsapp: settings.whatsapp,
      phone: settings.phone,
      email: settings.email,
      address: settings.address,
      facebook: social("Facebook"),
      linkedin: social("LinkedIn"),
      footerText: settings.footerText,
      seoTitle: settings.companyName,
      seoDescription: settings.footerText,
    },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(() => toast("Checked on this screen. Not saved to a database yet."))}
      className="grid max-w-[820px] gap-7"
    >
      {GROUPS.map((group) => (
        <fieldset key={group.title} className="grid grid-cols-2 gap-5 rounded-card border border-line p-5 max-[640px]:grid-cols-1">
          <legend className="px-2 text-xl font-extrabold">{group.title}</legend>
          {group.fields.map(({ name, label, hint, long }) => {
            const id = `setting-${name}`;
            const error = formState.errors[name]?.message;
            const shared = { id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-error`, ...register(name) };
            return (
              <Field key={name} id={id} label={label} hint={hint} error={error} className={long ? "col-span-full" : undefined}>
                {long ? <Textarea {...shared} /> : <Input {...shared} />}
              </Field>
            );
          })}
        </fieldset>
      ))}
      <Button type="submit" variant="blue" className="justify-self-start">
        Save settings
      </Button>
    </form>
  );
}
