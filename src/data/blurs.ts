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
