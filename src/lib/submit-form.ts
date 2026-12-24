import type { ContactRequest, DemoRequest } from "./validation/requests";

export type FormRequest =
  | { kind: "contact"; data: ContactRequest }
  | { kind: "demo"; data: DemoRequest };

export type SubmitResult = "saved" | "test" | "not-connected";

/**
 * TODO (B3): replace this with a Server Action that saves the request.
 * Until then nothing is sent or saved, and the form says so.
 */
export async function submitForm(request: FormRequest): Promise<SubmitResult> {
  if (process.env.NODE_ENV !== "development") return "not-connected";
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.info("Test only, nothing was saved:", request.kind);
  return "test";
}
