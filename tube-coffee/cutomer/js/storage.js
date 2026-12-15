// Prefix namespaces localStorage keys so this app does not collide with other sites on the same origin.
const prefix = "tube-coffee:";

// Initial seed data used when localStorage has no saved entry yet.
// Prices are stored in integer cents (e.g. 350 = $3.50) to avoid floating-point rounding bugs.
const defaults = {
  products: [
    {
      id: "palm-sugar-latte",
      name: "Palm Sugar Latte",
      description: "Palm sugar, espresso and fresh milk.",
      category: "coffee",
      priceCents: 350,
      image: "",
      active: true
    },
    {
      id: "iced-matcha-latte",
      name: "Iced Matcha Latte",
      description: "Matcha with creamy milk.",
      category: "matcha",
      priceCents: 375,
      image: "",
      active: true
    },
    {
      id: "strawberry-milk",
      name: "Strawberry Milk",
      description: "Strawberry purée with fresh milk.",
      category: "non-coffee",
      priceCents: 325,
      image: "",
      active: true
    }
  ],
  coupons: [
    { code: "WELCOME10", type: "percent", amount: 10, minSubtotalCents: 0, active: true },
    { code: "TAKE1", type: "fixed", amount: 100, minSubtotalCents: 1000, active: true }
  ],
  cart: { items: [], couponCode: null },
  orders: []
};

// Validate store names before reading/writing so typos fail loudly instead of silently using wrong keys.
function storageKey(key) {
  if (!Object.hasOwn(defaults, key)) {
    throw new TypeError(`Unknown TUBE Coffee store: ${key}`);
  }

  return prefix + key;
}

// Return a deep copy of defaults when nothing is saved yet (prevents mutating defaults in memory),
// or parse and return the saved JSON from localStorage.
export function readStore(key) {
  const saved = localStorage.getItem(storageKey(key));
  return saved === null ? structuredClone(defaults[key]) : JSON.parse(saved);
}

// Serialize a store value to JSON and save it to localStorage.
export function writeStore(key, value) {
  localStorage.setItem(storageKey(key), JSON.stringify(value));
}
