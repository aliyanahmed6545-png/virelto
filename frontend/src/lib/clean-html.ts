import "server-only";
import sanitizeHtml from "sanitize-html";

/**
 * Keeps only simple text formatting and removes everything else, such as scripts and styles.
 * It runs when an article is saved, and again before it is shown.
 */
export const cleanHtml = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: ["h2", "h3", "p", "br", "strong", "em", "u", "ul", "ol", "li", "blockquote", "a"],
    allowedAttributes: { a: ["href", "target", "rel"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      b: "strong",
      i: "em",
      h1: "h2",
      a: (tagName, { href = "" }): sanitizeHtml.Tag => ({
        tagName,
        attribs: /^https?:/i.test(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href },
      }),
    },
  });

/** Only the words, for counting them. */
export const plainText = (html: string) => sanitizeHtml(html.replace(/></g, "> <"), { allowedTags: [], allowedAttributes: {} }).trim();
