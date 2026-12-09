/* Shop product detail: what the page composes, identical for all 71 products */
export const productDetailData = {
  /* the detail cta lands on the contact form, same wording as every other section */
  ctaHref: { key: "action.contact", href: "#contact" },
  /* spec strip rows in render order, label by key; each key has its own value */
  specStrip: ["category", "unit", "sku", "warranty"],
  /* promise strip under the cta: icon and label by key */
  assuranceStrip: [
    { key: "payment", icon: "creditCardCheck" },
    { key: "delivery", icon: "truckElectric" },
  ],
  /* panel tabs in render order, label by key; each key has its own panel */
  tabs: ["about", "specifications", "features"],
  /* checklist panels on the features tab, label and items by key */
  features: ["install", "coverage"],
  /* trust cards: icon by key, never reusing a pitch icon */
  trust: [
    { key: "materials", icon: "brickWallShield" },
    { key: "brands", icon: "tags" },
    { key: "installation", icon: "toolbox" },
    { key: "warranty", icon: "certificate" },
  ],
  /* gallery and viewer labels by key; expand and thumb sit on the gallery's own controls */
  viewer: {
    expand: "detail.viewImage",
    thumb: "detail.thumb",
    close: "detail.close",
    previous: "detail.previous",
    next: "detail.next",
  },
} as const;
