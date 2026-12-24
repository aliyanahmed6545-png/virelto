"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { submitForm, type FormRequest, type SubmitResult } from "@/lib/submit-form";
import { ContactForm } from "./ContactForm";
import { DemoForm } from "./DemoForm";
import { FormResult } from "./FormResult";

export type RequestKind = "demo" | "contact";

export interface Interest {
  slug: string;
  name: string;
}

interface RequestFormsProps {
  startWith: RequestKind;
  only?: boolean;
  whatsapp: string;
  interests: Interest[];
}

function toMessage({ kind, data }: FormRequest): string {
  const lines = [
    `Hello VIRELTO, I am ${data.name}${data.company ? ` from ${data.company}` : ""}.`,
    kind === "demo"
      ? `I would like a demo. Interested in: ${data.interest}. Country: ${data.country}. Best time: ${data.time}.`
      : `Subject: ${data.subject}.`,
    data.message,
    `Email: ${data.email}, phone: ${data.phone}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function RequestForms({ startWith, only, whatsapp, interests }: RequestFormsProps) {
  const [kind, setKind] = useState<RequestKind>(startWith);
  const [result, setResult] = useState<{ status: SubmitResult | "failed"; message: string } | null>(null);

  const send = async (request: FormRequest) => {
    const message = toMessage(request);
    try {
      setResult({ status: await submitForm(request), message });
    } catch {
      setResult({ status: "failed", message });
    }
  };

  return (
    <div className="self-start rounded-panel bg-white p-[clamp(18px,2.6vw,34px)] text-ink">
      {!only && !result && (
        <div role="group" aria-label="Type of message" className="mb-4 grid grid-cols-2 rounded-[14px] bg-pale p-[5px]">
          {(["demo", "contact"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={kind === item}
              onClick={() => setKind(item)}
              className={cn("min-h-[46px] rounded-[10px] font-bold transition-colors", kind === item && "bg-deep text-white")}
            >
              {item === "demo" ? "Request a demo" : "General inquiry"}
            </button>
          ))}
        </div>
      )}
      {result && (
        <FormResult status={result.status} message={result.message} whatsapp={whatsapp} onBack={() => setResult(null)} />
      )}
      {/* The form stays in the page behind the result, so nothing the visitor typed is lost. */}
      <div hidden={Boolean(result)}>
        {kind === "demo" ? (
          <DemoForm interests={interests} onSend={(data) => send({ kind: "demo", data })} />
        ) : (
          <ContactForm onSend={(data) => send({ kind: "contact", data })} />
        )}
      </div>
    </div>
  );
}
