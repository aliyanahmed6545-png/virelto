const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Turns headings and paragraphs into the simple HTML that the article editor uses. */
export const partsToHtml = (parts: { heading?: string; text: string }[]) =>
  parts.map(({ heading, text }) => `${heading ? `<h2>${escape(heading)}</h2>` : ""}<p>${escape(text)}</p>`).join("");
