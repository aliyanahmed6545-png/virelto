import type { Article } from "@/types/content";

/** Sample articles, to show the layout. Replace them before launch. */
export const articles: Article[] = [
  {
    slug: "power-or-predictive-dialer",
    title: "Power or predictive: which dialer suits your team size?",
    excerpt: "How the number of agents changes the answer.",
    category: "Dialers",
    cover: "routes",
    author: "Sample author",
    date: "2026-12-01",
    isSample: true,
    body: [
      { text: "Both dialers call more than one number at a time. The difference is who decides how many: you, or the software." },
      { heading: "What a power dialer does", text: "A power dialer calls a set number of lines for each free agent. You choose the ratio and it stays the same all day. That makes it easy to explain, and easy to slow down if customers are being left waiting." },
      { heading: "What a predictive dialer does", text: "A predictive dialer starts calling before agents are free. It looks at how long calls usually last and guesses when the next agent will finish. Agents wait less, but a wrong guess means a customer hears silence." },
      { heading: "Why team size matters", text: "The guess gets better with more agents, because one long call matters less in a big group. In a small team, a single long call can throw the timing off. Small teams often start with a power dialer and look at predictive dialing later." },
      { heading: "A simple way to decide", text: "Try both in the simulation on our homepage. Change the number of agents and watch how often a call has to wait." },
    ],
  },
  {
    slug: "keeping-your-lists-clean",
    title: "Keeping your lists clean with do-not-call filtering",
    excerpt: "What to check before a campaign starts.",
    category: "Compliance",
    cover: "lists",
    author: "Sample author",
    date: "2026-11-18",
    isSample: true,
    body: [
      { text: "A clean list saves time and keeps you from calling people who asked not to be called. The checks are quick when they happen before the campaign, not during it." },
      { heading: "Remove repeated numbers", text: "The same person often appears twice with a different name or spacing. Calling them twice in a day is the fastest way to a complaint." },
      { heading: "Check the registers", text: "Many countries keep a register of numbers that must not receive sales calls. Rules differ from country to country, so ask a local adviser which ones apply to you." },
      { heading: "Add your own list", text: "People also tell your agents directly that they do not want calls. Those numbers belong on your own do-not-call list, and every campaign should use it." },
      { heading: "Keep a record", text: "Write down when each list was checked and against what. If somebody asks later, you have the answer." },
    ],
  },
  {
    slug: "why-people-pick-up-a-local-number",
    title: "Why people pick up a local number",
    excerpt: "How caller ID affects whether a call is answered.",
    category: "Calling tips",
    cover: "caller-id",
    author: "Sample author",
    date: "2026-11-04",
    isSample: true,
    body: [
      { text: "Before anyone hears your agent, they see a number. What that number looks like helps them decide whether to answer." },
      { heading: "Familiar feels safer", text: "A number from the same area could be a school, a clinic or a neighbour. A number from far away is easier to ignore." },
      { heading: "Use numbers you can answer", text: "People call back. The number you show should be one that your company owns and that reaches a person or a clear message." },
      { heading: "Know the rules", text: "Some places limit which numbers a business may show. Check this before you start, and do not show a number that is not yours." },
      { heading: "Watch the results", text: "Compare how often each number is answered. If one drops, rest it and find out why." },
    ],
  },
];
