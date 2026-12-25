// Prices are not shown on the site. Service descriptions are typed in the admin
// panel and can still mention them, so lines that quote an amount are left out.
const AMOUNT = /(₹|\$|\brs\.?|\binr)\s?\d/i;
const PRICE_NOTE = /^\s*\(?(our packages|pricing)\b/i;

export default function withoutPrices(text) {
  return (text || "")
    .split("\n")
    .filter((line) => !AMOUNT.test(line) && !PRICE_NOTE.test(line))
    .join("\n")
    .replace(/ at an? [\w-]+ price\b/gi, "")
    .trim();
}
