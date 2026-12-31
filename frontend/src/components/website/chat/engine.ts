import { chat } from "@/lib/data/chat";
import { isPhoneOrEmail, type ChatRequest } from "@/lib/validation/requests";
import { whatsappUrl } from "@/lib/whatsapp";
import type { SiteTexts } from "@/types/content";

export interface ChatProduct {
  slug: string;
  name: string;
  description: string;
  goodFor: string;
}

export interface ChatData {
  whatsapp: string;
  logo: string;
  /** The answers that the admin can change. */
  texts: SiteTexts["chat"];
  products: ChatProduct[];
  features: { slug: string; name: string }[];
}

export type Action =
  | { type: "menu"; text?: string }
  | { type: "products" }
  | { type: "product"; slug: string }
  | { type: "quiz" }
  | { type: "goal"; size: number }
  | { type: "recommend"; slug: string }
  | { type: "lead"; product?: string }
  | { type: "solutions" };

/** Something the visitor can tap. It runs an action or opens a link. */
export interface Option {
  key: string;
  label: string;
  action?: Action;
  href?: string;
}

/** The conversation so far: what we are asking, and the answers. */
export interface ChatState {
  asking: "name" | "contact" | "need" | null;
  lead: { name: string; contact: string; product: string };
  options: Option[];
}

export interface Reply {
  text: string;
  state: ChatState;
}

/** A finished request. The answer depends on whether the server could save it. */
export interface SaveStep {
  request: ChatRequest;
  saved: Reply;
  failed: Reply;
}

export const startState: ChatState = {
  asking: null,
  lead: { name: "", contact: "", product: "" },
  options: [],
};

const back: Option = { key: "0", label: chat.menu.back, action: { type: "menu", text: chat.menuAgain } };
const demo: Option = { key: "3", label: chat.menu.demo, action: { type: "lead" } };

const onWhatsapp = (data: ChatData, text = "Hello VIRELTO, I have a question."): Option => ({
  key: "9",
  label: chat.menu.whatsapp,
  href: whatsappUrl(data.whatsapp, text),
});

/** What the assistant says after the visitor chooses an option. */
export function run(action: Action, state: ChatState, data: ChatData): Reply {
  const say = (text: string, options: Option[], change: Partial<ChatState> = {}): Reply => ({
    text,
    state: { ...state, asking: null, ...change, options },
  });

  switch (action.type) {
    case "menu":
      return say(action.text ?? chat.menuBack, [
        { key: "1", label: chat.menu.products, action: { type: "products" } },
        { key: "2", label: chat.menu.choose, action: { type: "quiz" } },
        demo,
        { key: "4", label: chat.menu.solutions, action: { type: "solutions" } },
        onWhatsapp(data),
      ]);
    case "products":
      return say(chat.whichProduct, [
        ...data.products.map((product, i) => ({
          key: String(i + 1),
          label: product.name,
          action: { type: "product" as const, slug: product.slug },
        })),
        back,
      ]);
    case "product":
    case "recommend": {
      const product = data.products.find((item) => item.slug === action.slug);
      if (!product) return run({ type: "products" }, state, data);
      const lead = { ...state.lead, product: product.name };
      const page: Option = { key: "1", label: "Open its page", href: `/products/${product.slug}` };
      const ask: Option = { ...demo, action: { type: "lead", product: product.name } };
      if (action.type === "recommend") {
        return say(`I would start with the ${product.name}. ${product.description}`, [page, ask, back], { lead });
      }
      return say(
        `${product.name}: ${product.description}\n\nGood for: ${product.goodFor.toLowerCase()}.`,
        [page, ask, { key: "5", label: "Other products", action: { type: "products" } }, back],
      );
    }
    case "quiz":
      return say(
        chat.quiz.size,
        chat.quiz.sizes.map((label, i) => ({ key: String(i + 1), label, action: { type: "goal", size: i } })),
      );
    case "goal":
      return say(
        chat.quiz.goal,
        chat.quiz.goals.map((goal, i) => ({
          key: String(i + 1),
          label: goal.label,
          action: { type: "recommend", slug: action.size > 0 ? goal.large : goal.small },
        })),
      );
    case "solutions":
      return say(data.texts.solutions, [
        { key: "1", label: "See the solutions", href: "/solutions" },
        demo,
        back,
      ]);
    case "lead":
      return say(chat.lead.name, [], {
        asking: "name",
        lead: { ...state.lead, product: action.product ?? state.lead.product },
      });
  }
}

/** The next question while we are taking details for a demo. */
function takeDetails(text: string, state: ChatState, data: ChatData): Reply | SaveStep {
  if (state.asking === "name") {
    const name = text.slice(0, 100);
    return { text: chat.lead.contact(name), state: { ...state, asking: "contact", lead: { ...state.lead, name }, options: [] } };
  }
  if (state.asking === "contact") {
    if (!isPhoneOrEmail(text)) return { text: chat.lead.contactAgain, state };
    return { text: chat.lead.need, state: { ...state, asking: "need", lead: { ...state.lead, contact: text }, options: [] } };
  }
  const { name, contact, product } = state.lead;
  const message = [
    `Hello VIRELTO, I am ${name}. ${text}`,
    product && `Interested in: ${product}`,
    `Contact: ${contact}`,
  ].filter(Boolean).join("\n");
  const lines = [name, contact, text, product].filter(Boolean);
  return {
    request: { name, contact, product, message: text },
    saved: { text: chat.lead.saved(lines), state: { ...startState, options: [back] } },
    failed: {
      text: chat.lead.failed(lines),
      state: { ...startState, options: [{ ...onWhatsapp(data, message), label: "Send on WhatsApp" }, back] },
    },
  };
}

/** What the assistant says after the visitor types something. */
export function read(input: string, state: ChatState, data: ChatData): Reply | SaveStep {
  const text = input.trim().slice(0, 500);
  const lower = text.toLowerCase();
  const { words } = chat;
  const say = (reply: string, options: Option[]): Reply => ({ text: reply, state: { ...state, options } });

  if (words.menu.test(text)) return run({ type: "menu" }, state, data);
  if (state.asking) return takeDetails(text, state, data);

  const option = state.options.find((item) => item.key === lower || item.label.toLowerCase() === lower);
  if (option?.action) return run(option.action, state, data);
  if (option) return say(`Tap "${option.label}" to open it.`, state.options);

  if (words.inbound.test(text)) return say(data.texts.inbound, [demo, back]);

  const product =
    data.products.find((item) => lower.includes(item.name.toLowerCase())) ??
    data.products.find(
      (item) => /dialer|pbx|voicemail/i.test(item.name) && lower.split(/\W+/).includes(item.name.toLowerCase().split(" ")[0]),
    );
  if (product) return run({ type: "product", slug: product.slug }, state, data);

  if (words.price.test(text)) {
    return say(data.texts.price, [
      { key: "3", label: "Get a quote", action: { type: "lead" } },
      onWhatsapp(data, "Hello VIRELTO, I would like a price for my call center."),
      back,
    ]);
  }
  if (words.demo.test(text)) return run({ type: "lead" }, state, data);
  if (words.choose.test(text)) return run({ type: "quiz" }, state, data);
  if (words.products.test(text)) return run({ type: "products" }, state, data);
  if (words.solutions.test(text)) return run({ type: "solutions" }, state, data);

  const feature = data.features.find((item) => {
    const name = item.name.toLowerCase();
    return lower.includes(name) || name.split(" ").some((w) => w.length > 4 && w !== "agent" && lower.split(/\W+/).includes(w));
  });
  if (feature) {
    return say(`${feature.name} is one of our features. Its page shows what it does and a sample screen.`, [
      { key: "1", label: `Open ${feature.name}`, href: `/features/${feature.slug}` },
      demo,
      back,
    ]);
  }
  if (words.person.test(text)) {
    return say(data.texts.person, [{ key: "3", label: "Leave my details", action: { type: "lead" } }, onWhatsapp(data), back]);
  }
  if (words.hello.test(text)) return run({ type: "menu", text: chat.helloAgain }, state, data);
  return say(data.texts.unknown, [onWhatsapp(data, `Hello VIRELTO, I have a question: ${text}`), back]);
}
