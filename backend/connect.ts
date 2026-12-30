import dns from "node:dns";
import mongoose from "@/lib/mongoose";

// Next.js reloads files while you work, which would open a new connection each time.
// globalThis survives a reload, so the one connection is kept there and used again.
const store = globalThis as typeof globalThis & { databaseConnection?: Promise<typeof mongoose> };

/**
 * On some Windows computers Node.js cannot read the DNS settings and asks 127.0.0.1,
 * where nothing answers. Atlas addresses need DNS, so public servers are used instead.
 */
function repairWindowsDns() {
  const broken = dns.getServers().every((server) => server === "127.0.0.1" || server === "::1");
  if (process.platform !== "win32" || !broken) return;

  const servers = ["1.1.1.1", "8.8.8.8"];
  dns.setServers(servers);
  dns.promises.setServers(servers); // Inside Next.js the line above does not reach this one, and MongoDB uses it.
}

/** Call this before every database query. Only the first call really connects. */
export function connectToDatabase(): Promise<typeof mongoose> {
  if (!store.databaseConnection) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("MONGODB_URI is missing. Add it to frontend/.env.local.");

    repairWindowsDns();
    store.databaseConnection = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 10_000,
        maxPoolSize: 10,
        bufferCommands: false, // Fail at once when there is no connection, instead of waiting.
        autoCreate: false, // The seed script makes the collections and indexes,
        autoIndex: false, // so the website does not repeat that work on every start.
      })
      .catch((error: unknown) => {
        store.databaseConnection = undefined; // Let the next call try again.
        throw error;
      });
  }
  return store.databaseConnection;
}
