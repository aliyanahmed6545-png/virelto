import type { Sample } from "@/types/content";

/** The sample screen a new item starts with. All names and numbers are made up, and the page says so. */
export const defaultSamples: { [Kind in Sample["type"]]: Extract<Sample, { type: Kind }> } = {
  board: { type: "board" },
  phone: { type: "phone" },
  chart: { type: "chart", caption: "Answered calls by hour" },
  recording: { type: "recording", title: "Sample recording" },
  list: {
    type: "list",
    rows: [
      { label: "555 0142", value: "Answered", tone: "good" },
      { label: "555 0117", value: "Busy, redial 3 pm", tone: "attention" },
      { label: "555 0163", value: "No answer", tone: "stopped" },
      { label: "555 0188", value: "Dialing now", tone: "good" },
    ],
  },
  record: {
    type: "record",
    title: "Sample contact",
    rows: [
      { label: "Phone", value: "555 0142" },
      { label: "Last call", value: "Answered", tone: "good" },
      { label: "Next step", value: "Call back", tone: "attention" },
    ],
  },
  conversation: {
    type: "conversation",
    messages: [
      { from: "agent", text: "Good morning, is this a good time to talk?" },
      { from: "customer", text: "Yes, I have a few minutes." },
      { from: "agent", text: "Thank you. I will keep it short." },
    ],
  },
};
