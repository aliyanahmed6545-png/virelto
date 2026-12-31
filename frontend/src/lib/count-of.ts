const WORDS = [
  "No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty",
];

/** countOf(11, "tool") gives "Eleven tools", so a text stays true when an item is added. */
export const countOf = (count: number, word: string) => `${WORDS[count] ?? count} ${word}${count === 1 ? "" : "s"}`;

/** Puts the real number in a text: "{tools} for calling out" gives "Eleven tools for calling out". */
export const fillCount = (text: string, count: number) =>
  text.replace(/\{(products|tools)\}/g, (_, words: string) => countOf(count, words.slice(0, -1)));
