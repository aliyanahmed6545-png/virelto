"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import type { SubmitResult } from "@/lib/validation/requests";
import { whatsappUrl } from "@/lib/whatsapp";

const TEXT: Record<SubmitResult, { title: string; text: string }> = {
  saved: {
    title: "Thank you, we have your request",
    text: "The team will contact you using the details you gave.",
  },
  "too-many": {
    title: "Please wait a few minutes",
    text: "Several messages came from your connection in a short time, so this one was not sent. Try again in ten minutes, or send the same details on WhatsApp.",
  },
  failed: {
    title: "Your message was not sent",
    text: "Something went wrong on our side. Please try again, or send the same details on WhatsApp.",
  },
};

interface FormResultProps {
  status: SubmitResult;
  message: string;
  whatsapp: string;
  onBack: () => void;
}

export function FormResult({ status, message, whatsapp, onBack }: FormResultProps) {
  const ref = useRef<HTMLDivElement>(null);
  const good = status === "saved";

  useEffect(() => ref.current?.focus(), []);

  return (
    <div ref={ref} tabIndex={-1} role={good ? "status" : "alert"} className="grid justify-items-start gap-3.5 py-[30px] outline-none">
      {good ? (
        <CircleCheck aria-hidden="true" strokeWidth={1.4} className="size-[76px] text-deep" />
      ) : (
        <CircleAlert aria-hidden="true" strokeWidth={1.4} className="size-[76px] text-bad" />
      )}
      <h3 className="text-[26px]">{TEXT[status].title}</h3>
      <p>{TEXT[status].text}</p>
      <div className="flex flex-wrap gap-3">
        {!good && <ButtonLink href={whatsappUrl(whatsapp, message)}>Send on WhatsApp</ButtonLink>}
        <Button variant="outline" onClick={onBack}>
          {good ? "Send another message" : "Back to the form"}
        </Button>
      </div>
    </div>
  );
}
