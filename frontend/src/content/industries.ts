import type { Industry } from "@/types/content";

// Draft text from the approved design. The client can change it.
export const industries: Industry[] = [
  {
    slug: "bpo",
    icon: "bpo",
    name: "BPO",
    callTitle: "One agent, several clients",
    description: "The script and caller ID change with each client, so agents always use the right name.",
    points: [
      "A script and caller ID for each client",
      "Separate reports you can send to each client",
      "Move agents between campaigns in seconds",
    ],
    suggestedProduct: "predictive-dialer",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "Good afternoon, I am calling for Northside Clinic about your appointment.",
        },
        { from: "customer", text: "Oh yes, is it still on Thursday?" },
        {
          from: "agent",
          text: "It is. Shall I send you a reminder that morning?",
        },
      ],
    },
    related: ["predictive-dialer", "debt-collection", "solar", "real-estate"],
  },
  {
    slug: "debt-collection",
    icon: "debt-collection",
    name: "Debt collection",
    callTitle: "A payment plan",
    description: "Account history opens with the call, and the agreed plan is saved to the record.",
    points: [
      "Account history on screen before the call connects",
      "Agreed payment plans saved to the record",
      "Calls placed only within the hours you set",
    ],
    suggestedProduct: "predictive-dialer",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "I can see part of the balance was paid last month, thank you.",
        },
        {
          from: "customer",
          text: "I can manage the rest, but not all at once.",
        },
        {
          from: "agent",
          text: "That is fine. Let us split it into three payments.",
        },
      ],
    },
    related: ["predictive-dialer", "solar", "real-estate", "travel"],
  },
  {
    slug: "solar",
    icon: "solar",
    name: "Solar",
    callTitle: "Booking a site visit",
    description: "The assistant asks about ownership first, so agents talk to people who can say yes.",
    points: [
      "Ask about home ownership before an agent joins",
      "Book site visits during the call",
      "Try again at the time of day people answer",
    ],
    suggestedProduct: "ai-dialer",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "You asked about panels for your roof. Is it a house you own?",
        },
        { from: "customer", text: "Yes, and the bills keep going up." },
        {
          from: "agent",
          text: "Then a short visit is the next step. Is Saturday any good?",
        },
      ],
    },
    related: ["ai-dialer", "real-estate", "travel", "fundraising"],
  },
  {
    slug: "real-estate",
    icon: "real-estate",
    name: "Real estate",
    callTitle: "Following up a viewing",
    description: "Notes from the viewing are on screen before the buyer answers.",
    points: [
      "Viewing notes ready before the buyer answers",
      "Click a number on a listing to call it",
      "Callbacks go to the agent who knows the buyer",
    ],
    suggestedProduct: "progressive-dialer",
    sample: {
      type: "conversation",
      messages: [
        { from: "agent", text: "How did you feel about the flat on Saturday?" },
        { from: "customer", text: "Loved it, but the kitchen is small." },
        {
          from: "agent",
          text: "There is one with a bigger kitchen two streets away.",
        },
      ],
    },
    related: ["progressive-dialer", "travel", "fundraising", "insurance"],
  },
  {
    slug: "travel",
    icon: "travel",
    name: "Travel",
    callTitle: "A change of dates",
    description: "Agents work through every affected booking without dialing a single number.",
    points: [
      "Work through every affected booking in order",
      "Send confirmations while on the line",
      "Remote agents covering different time zones",
    ],
    suggestedProduct: "auto-dialer",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "Your booking can move to the 14th at no extra cost.",
        },
        { from: "customer", text: "Perfect. Does the hotel move too?" },
        {
          from: "agent",
          text: "Yes, both. I am sending the new confirmation now.",
        },
      ],
    },
    related: ["auto-dialer", "fundraising", "insurance", "home-services"],
  },
  {
    slug: "fundraising",
    icon: "fundraising",
    name: "Fundraising",
    callTitle: "Thanking a regular donor",
    description: "Past gifts show on screen, so the call starts with a proper thank you.",
    points: [
      "Past gifts on screen for a proper thank you",
      "Leave a message when nobody answers",
      "Leave out people who asked not to be called",
    ],
    suggestedProduct: "auto-dialer",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "I am calling to say thank you. Your gift helped open the new classroom.",
        },
        { from: "customer", text: "That is lovely to hear." },
        {
          from: "agent",
          text: "Would you like to hear about this year's plan?",
        },
      ],
    },
    related: ["auto-dialer", "insurance", "home-services", "facilities"],
  },
  {
    slug: "insurance",
    icon: "insurance",
    name: "Insurance",
    callTitle: "A renewal call",
    description: "One agent for one call, so nobody hears silence when they pick up.",
    points: [
      "Renewal dates turned into a daily call list",
      "One agent ready for every call",
      "Recordings kept for quality checks",
    ],
    suggestedProduct: "progressive-dialer",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "Your car policy ends next week. Has anything changed this year?",
        },
        { from: "customer", text: "I drive a lot less now." },
        {
          from: "agent",
          text: "That could lower the price. Let me check it for you.",
        },
      ],
    },
    related: ["progressive-dialer", "home-services", "facilities", "bpo"],
  },
  {
    slug: "home-services",
    icon: "home-services",
    name: "Home services",
    callTitle: "Confirming a repair",
    description: "A steady pace gives the team time to update each job between calls.",
    points: [
      "Confirm tomorrow's visits in one session",
      "Add notes straight to the job",
      "Remind customers without tying up the phone",
    ],
    suggestedProduct: "power-dialer",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "Our engineer can be with you between two and four.",
        },
        { from: "customer", text: "Could he call when he is on the way?" },
        { from: "agent", text: "Of course, I have added that to the job." },
      ],
    },
    related: ["power-dialer", "facilities", "bpo", "debt-collection"],
  },
  {
    slug: "facilities",
    icon: "facilities",
    name: "Facilities",
    callTitle: "Checking on a site",
    description: "Every site shares one company number, wherever the caller sits.",
    points: [
      "One company number for every site",
      "Send calls to the engineer on duty",
      "Keep a record of every service request",
    ],
    suggestedProduct: "hosted-pbx",
    sample: {
      type: "conversation",
      messages: [
        {
          from: "agent",
          text: "The lift at your east entrance was serviced this morning.",
        },
        { from: "customer", text: "Good. Is the report ready?" },
        { from: "agent", text: "It is in your inbox, with photos." },
      ],
    },
    related: ["hosted-pbx", "bpo", "debt-collection", "solar"],
  },
];
