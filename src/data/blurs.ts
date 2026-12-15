/* Blur placeholders per image type (string src has no auto-blur) */
export const blurs = {
  /* brand badge — the current logo, downscaled */
  logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgklEQVR42k3Bu0tbYRgH4N/7nS85l0jrBS9QOjWmkv9AELIUmoCDxkE50aVmt2C3Ug6ndHDyAm4iUkrUSZ1MDoWeVZwVNdgLBKx0KpLEJN8539u1z0PfDwv7KtbfNHCZMOh9p4MVw8Bwdql2hv9IBu6JSCUFfelF8VvHkR/7LKN4s593e4rbZoKyGbe2KZjxg4B3PaUWraRcHhsw3VizpZkPnqSMimbMA2BJgou9blxO2cmN56POZL3RPAKzGHpqznRVbBLxFQDQxef8lG3S3rMRO924b+2Ou0EZAG4PC7spW75pdyJWkT4RiSS+DvWb6Z93rbVxNyhzmJNhmJPphepy8zFacyxJjiVn6e5kmh9aanWiFKxfV17/AfMOCeOXFNh+sVA165XCimWJTfG3qeYmSsE6e55gxicCBxDxeazxoX6aNzOl6tZjOy6K7GJwxJ4nyPe1IMowGaM6wiAIWQBg9sTLpdqx9LycJN+PAACEV8T4TQQbjMJDQxpEfjcMc/IfW6KkZYOT/H0AAAAASUVORK5CYII=",
  /* transparent — third-party marks (brands, certifications, Google) */
  mark: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNgYGBgAAAABQABeqhXUAAAAABJRU5ErkJggg==",
  /* neutral mid grey, the photos' average tone — content imagery */
  image:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFUlEQVR42mNsqK1nwAaYGHCAwSkBAC0AAYwPcRQgAAAAAElFTkSuQmCC",
  /* mid grey — avatars */
  avatar:
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEUlEQVR4nGOoqGnCihiGlgQAhmRdgbNoafUAAAAASUVORK5CYII=",
} as const;

/* per photo: a 16px copy, so the first paint shows the photo blurred, not grey */
export const photoBlurs: Record<string, string> = {
  "/images/hero/default.webp":
    "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAwAgCdASoQAAoAAoBCJQBOj+ACubRptkMngAD5R3/8TlQUJQ5MNXHDY3vwpSXNoL9r4iVlgw4bybW05KZ4lNnUz3eQUaqXp5A8fpluOLtnKnxDc8gCKTHafYZ3OHniuhhjoEFaImzH203pfwAAAA==",
  "/images/hero/shop.webp":
    "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoQAAoAAoBCJYwC7AEHI38d8JgA/p/tJbUnamZX73oLhkAQIubIlb22PpKAugpK6NBMN8vScGMz/RjfgURYzkHLUTcl8GuFnClBF8lWrNjjB64AAAA=",
  "/images/products/roof-shingles/timberline-hdz-pewter-gray/timberline-hdz-pewter-gray-1.webp":
    "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACQAQCdASoQABAAAoBCJZwAAq16DAAA/vjjnQBe/5LKm5C3ImHkawGsZPIg5isSuzeoQy2j33iaDCf1jrmh3sVOWrasESKzV3bANLolPy8+dhtAAAA=",
  "/images/products/metal-roofing/brakki-19pc/brakki-19pc-1.webp":
    "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoQABAAAoBCJZwAAmqR+ZhDLAAA+TF0gvXyXQV9MkFx4QS4LwCvPqDcWuxajhtXAZFBh6cqLORXBuBNG6bsPrN7NkKx24ree/fvWjKqQ2FYAAAA",
  "/images/products/underlayment/dupont-tyvek-120/dupont-tyvek-120-1.webp":
    "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQABAAAoBCJZwC7AEMJ0AAAPkjuWw7wW1tNtS3gmjsULp7ho6l4Ue/B+F2BoRRkyg6CVw8+5F7io10BDCcQAAA",
  "/images/services/roof-repair.webp":
    "data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAACQAgCdASoQABAAAoBCJZQCw7afjnw6sEuDQ9l4AAD+68beHWh44k4Z6ufBFor5LviU5AEWG8+Sxa3rvJX82bfwuzwPn23xUvvv+Wv7bhbNQUE8SuEqV2WRd4XbOp7mLdQs9QDph6fjilDC/a2Frgk4iEvVRAAA",
  "/images/services/storm-damage-repair.webp":
    "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADQAQCdASoQABAAAoBCJZwC7ACVrFJwAAD+PEQbSsmvOr9SL6PGeNk9n47OSKbwHJoKkD4Ozx/Wba5iF8rgUKQE2RqFh7d9ca9VYQoavzoudnOavByTUQ1wNUFsPygSagGGAAAA",
  "/images/services/roof-replacement.webp":
    "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQAgCdASoQABAAAoBCJYgCdDBQCIcGEV2TCaAA/TMM7nlnZ43t1aKJL6vvl6waPZNHfEyGsrYqxwIZIAcmMx0T0I6sNsCs8MRLVvv4vj8LnhaE9NaVRFmFJHBqAbspGQV/vM2lgOxO+vo7i3hUVQTsjiDuZlIoYQnaeAAA",
};
