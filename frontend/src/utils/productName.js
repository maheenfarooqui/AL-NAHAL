// Short name for product cards: removes the part in brackets.
// "Sidr (Beri) Honey" -> "Sidr Honey". The full name is still shown on the detail page.
export const getShortName = (name = "") =>
  name.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
