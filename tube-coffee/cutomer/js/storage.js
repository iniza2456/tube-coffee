  const prefix = "tube-coffee:";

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

  function storageKey(key) {
    if (!Object.hasOwn(defaults, key)) {
      throw new TypeError(`Unknown TUBE Coffee store: ${key}`);
    }

    return prefix + key;
  }

  export function readStore(key) {
    const saved = localStorage.getItem(storageKey(key));
    return saved === null ? structuredClone(defaults[key]) : JSON.parse(saved);
  }

  export function writeStore(key, value) {
    localStorage.setItem(storageKey(key), JSON.stringify(value));
  }

