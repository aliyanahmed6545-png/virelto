import mongoose, { type ClientSession } from "@/lib/mongoose";
import { connectToDatabase } from "./connect";

/** A transaction: all changes inside it are saved together, or none of them. */
export async function together(work: (session: ClientSession) => Promise<void>) {
  await connectToDatabase();
  await mongoose.connection.transaction(work);
}
