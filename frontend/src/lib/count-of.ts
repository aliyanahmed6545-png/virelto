const WORDS = [
  "No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty",
];

/** countOf(11, "tool") gives "Eleven tools", so a text stays true when an item is added. */
export const countOf = (count: number, word: string) => `${WORDS[count] ?? count} ${word}${count === 1 ? "" : "s"}`;
