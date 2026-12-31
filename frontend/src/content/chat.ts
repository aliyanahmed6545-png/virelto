/**
 * The menu and questions of the assistant, and the words it listens for.
 * Its longer answers are in site-texts.ts, because the admin can change them.
 */
export const chat = {
  helloAgain: "Hello! What can I help you with?",
  menuAgain: "What else can I help with?",
  menuBack: "Back at the main menu. Choose an option.",
  menu: {
    products: "See the products",
    choose: "Help me choose a dialer",
    demo: "Request a demo",
    solutions: "Solutions and voice lines",
    whatsapp: "Continue on WhatsApp",
    back: "Main menu",
  },
  whichProduct: "Which product would you like to know about?",
  lead: {
    name: "I'll take a few details. What is your name?",
    contact: (name: string) => `Thanks, ${name}. What phone number or email should the team use?`,
    contactAgain: "That does not look like a full phone number or email. Could you type it again?",
    need: "How many agents do you have, and who do you call?",
    saved: (lines: string[]) =>
      `Thank you, we have your request:\n\n${lines.join("\n")}\n\nThe team will contact you using these details.`,
    failed: (lines: string[]) =>
      `Sorry, your request was not sent:\n\n${lines.join("\n")}\n\nTap the button to send it on WhatsApp instead.`,
  },
  quiz: {
    size: "How many agents will be calling?",
    sizes: ["1 to 5", "6 to 20", "More than 20"],
    goal: "What matters most on these calls?",
    goals: [
      // small: the answer for a team of 1 to 5. large: for bigger teams.
      { label: "Reaching as many people as possible", small: "power-dialer", large: "predictive-dialer" },
      { label: "Never keeping a customer waiting", small: "progressive-dialer", large: "progressive-dialer" },
      { label: "Filtering a cold list first", small: "ai-dialer", large: "ai-dialer" },
      { label: "A steady pace I can control", small: "power-dialer", large: "power-dialer" },
    ],
  },
  words: {
    menu: /^(menu|cancel|start over)$/i,
    inbound: /inbound|incoming/i,
    price: /pric|cost|how much|\brates?\b/i,
    demo: /demo|trial|quote/i,
    choose: /which|choose|recommend|best/i,
    products: /product|dialer/i,
    solutions: /solution|voip|\bsip\b|trunk|\bivr\b|cloud/i,
    hello: /\b(hi|hello|hey|salam|assalam)/i,
    person: /person|human|agent|call me|support|whatsapp|phone|contact/i,
  },
};
