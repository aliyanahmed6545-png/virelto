import type { Solution } from "@/types/content";

// Draft text from the approved design. The client can change it.
export const solutions: Solution[] = [
  {
    slug: "voip-routes",
    icon: "voip-routes",
    name: "VoIP routes",
    description: "Voice routes for the countries your campaigns dial.",
    points: [
      "Choose routes by country and call quality",
      "A second route to fall back on",
      "See the quality of each route in your reports",
    ],
    sample: {
      type: "list",
      rows: [
        { label: "Pakistan", value: "Route active", tone: "good" },
        { label: "United Kingdom", value: "Route active", tone: "good" },
        { label: "United States", value: "Route active", tone: "good" },
        { label: "Second route", value: "Ready", tone: "attention" },
      ],
    },
    related: ["vc-dialer", "sip-trunking", "cloud-telephony", "ivr-system"],
  },
  {
    slug: "vc-dialer",
    icon: "vc-dialer",
    name: "VC Dialer",
    description: "The dialer your agents work in all day, set up for your campaigns.",
    points: [
      "Installed and set up for you",
      "Lists, scripts and results in one screen",
      "Training for agents and managers",
    ],
    sample: { type: "board" },
    related: ["voip-routes", "sip-trunking", "cloud-telephony", "ivr-system"],
  },
  {
    slug: "sip-trunking",
    icon: "sip-trunking",
    name: "SIP trunking",
    description: "Connects the phone system you have to the public network over the internet.",
    points: [
      "Keep your current phones and numbers",
      "Add lines when a campaign needs them",
      "Works with most office phone systems",
    ],
    sample: {
      type: "record",
      title: "Trunk",
      rows: [
        { label: "Status", value: "Connected" },
        { label: "Lines in use", value: "14 of 30" },
        { label: "Numbers", value: "Kept" },
        { label: "Second route", value: "Ready" },
      ],
    },
    related: ["voip-routes", "vc-dialer", "cloud-telephony", "ivr-system"],
  },
  {
    slug: "cloud-telephony",
    icon: "cloud-telephony",
    name: "Cloud telephony",
    description: "Your phone system hosted online, with no exchange box in the office.",
    points: [
      "Extensions on desk phones, laptops and mobiles",
      "Voicemail, transfer and call groups",
      "Add a new person in a few minutes",
    ],
    sample: {
      type: "list",
      rows: [
        { label: "Extension 101, Reception", value: "Free", tone: "good" },
        {
          label: "Extension 102, Sales",
          value: "On a call",
          tone: "attention",
        },
        { label: "Extension 103, Accounts", value: "Free", tone: "good" },
        { label: "Extension 104, Stores", value: "Voicemail", tone: "stopped" },
      ],
    },
    related: ["voip-routes", "vc-dialer", "sip-trunking", "ivr-system"],
  },
  {
    slug: "ivr-system",
    icon: "ivr-system",
    name: "IVR system",
    description: "Recorded menus that take a key press and send the caller to the right place.",
    points: [
      "Record your own menu or use text-to-speech",
      "Different menus for day and night",
      "See which options people press",
    ],
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "Press 1 for sales, 2 for accounts, or 0 to speak to someone.",
        },
        { from: "customer", text: "2" },
        { from: "agent", text: "Thank you. Connecting you to accounts." },
      ],
    },
    related: ["voip-routes", "vc-dialer", "sip-trunking", "cloud-telephony"],
  },
];
