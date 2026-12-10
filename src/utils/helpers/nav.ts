/* a nav link's aria-current: "page" on its own page, "true" on a page below it (a product under the shop) */
export const navCurrent = (pathname: string, href: string) =>
  pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined;
