import type { VisitorRequest } from "@/lib/validation/requests";
import { connectToDatabase } from "./connect";
import { DemoRequest, Inquiry } from "./models";

/** Saves a request that has already been checked. It throws when saving fails. */
export async function saveRequest(request: VisitorRequest, page: string): Promise<void> {
  await connectToDatabase();
  switch (request.kind) {
    case "contact":
      await Inquiry.create({ ...request.data, source: "website", page });
      return;
    case "demo":
      await DemoRequest.create({ ...request.data, page });
      return;
    case "chat": {
      const { name, contact, product, message } = request.data;
      await Inquiry.create({
        name,
        ...(contact.includes("@") ? { email: contact } : { phone: contact }),
        subject: product ? `Interested in ${product}` : "Chat request",
        message,
        source: "chatbot",
        page,
      });
    }
  }
}
