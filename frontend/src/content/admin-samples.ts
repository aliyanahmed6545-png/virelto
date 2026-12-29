import type { AdminRequest, MediaFile, RequestStatus } from "@/types/admin";

// Made-up requests for the admin screens. No real people. Deleted in B6.

type Seed = [kind: "inquiry" | "demo", day: number, topic: string, status: RequestStatus, message: string, source: string];

const seeds: Seed[] = [
  ["demo", 25, "Predictive Dialer", "New", "We have 24 agents and call three cities.", "Demo page"],
  ["inquiry", 25, "Question about SIP trunking", "New", "Can we keep the office phones we have now?", "Contact page"],
  ["demo", 24, "Power Dialer", "New", "Small sales team, first time using a dialer.", "Homepage"],
  ["inquiry", 24, "Call recordings", "In progress", "How long can recordings be kept?", "Chatbot"],
  ["demo", 23, "AI Dialer", "In progress", "We would like to filter a cold list first.", "Demo page"],
  ["demo", 23, "Hosted PBX", "Contacted", "Two offices that need to share one number.", "Homepage"],
  ["inquiry", 22, "Price for 10 agents", "Contacted", "Please send a price for ten agents.", "Contact page"],
  ["demo", 21, "Virtual Call Center", "Completed", "All agents work from home.", "Demo page"],
  ["inquiry", 20, "CRM connection", "In progress", "Which CRMs can be connected?", "Contact page"],
  ["demo", 19, "Click to Call", "Completed", "Calls start from property listings.", "Product page"],
  ["inquiry", 19, "Partnership", "Rejected", "Offer that is not related to call centers.", "Contact page"],
  ["demo", 18, "Not sure yet", "Contacted", "We need help choosing a dialer.", "Chatbot"],
  ["inquiry", 17, "Do-not-call lists", "Completed", "Can we upload our own list?", "Contact page"],
  ["demo", 16, "Progressive Dialer", "Completed", "Calls to existing customers only.", "Demo page"],
  ["demo", 15, "Auto Dialer", "Completed", "Moving away from manual dialing.", "Homepage"],
  ["inquiry", 13, "Training", "Completed", "Do you train new managers?", "Contact page"],
  ["demo", 12, "Outbound Calling", "Rejected", "Test message.", "Demo page"],
];

export const requests: AdminRequest[] = seeds.map(([kind, day, topic, status, message, source], i) => ({
  id: `sample-${i + 1}`,
  kind,
  name: `Sample visitor ${i + 1}`,
  email: `visitor${i + 1}@example.com`,
  phone: `+00 555 01${String(i + 10)}`,
  company: `Sample company ${i + 1}`,
  topic,
  country: kind === "demo" ? "Sample country" : undefined,
  time: kind === "demo" ? "Any time" : undefined,
  message,
  source,
  date: `2026-12-${day}`,
  status,
}));

export const media: MediaFile[] = [
  { id: "hero", name: "hero-call-center.jpg", src: "/images/hero-call-center.jpg", alt: "Call center agents wearing headsets at a shared desk", size: "158 KB", usedOn: "Homepage" },
  { id: "logo", name: "virelto-logo.svg", src: "/logo/virelto-logo.svg", alt: "VIRELTO Telecom Solutions", size: "10 KB", usedOn: "Header" },
  { id: "mark", name: "virelto-mark.svg", src: "/logo/virelto-mark.svg", alt: "VIRELTO symbol", size: "2 KB", usedOn: "Chat window" },
];
