/**
 * Excel runs a cell that starts with = + - or @ as a formula, also when a visitor typed it in a form.
 * An apostrophe in front makes it plain text. The last group has the wide forms of the same signs.
 */
const FORMULA = /^[\s\u0000-\u001f\ufeff\u200b]*[=+\-@\uff1d\uff0b\uff0d\uff20]/;
const STARTS_WITH_CONTROL = /^[\t\r\n]/;

function cell(value: string) {
  const safe = FORMULA.test(value) || STARTS_WITH_CONTROL.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

/** Makes a CSV file that Excel and Google Sheets open correctly, also with names in other alphabets. */
export const toCsv = (rows: string[][]) => `\ufeff${rows.map((row) => row.map(cell).join(",")).join("\r\n")}\r\n`;
