import { NotFound } from "@/shared-sections/not-found/components/NotFound";
import { Marquee } from "@/shared-sections/marquee/components/organisms/Marquee";
import { Products } from "@/shared-sections/products/components/Products";
import { Brands } from "@/shared-sections/brands/components/organisms/Brands";
import { Contact } from "@/shared-sections/contact/components/organisms/Contact";

/* localized 404: inside the shell, closing like the shop (catalog, brands, contact) */
export default function LocaleNotFound() {
  return (
    <>
      <NotFound />
      <Marquee />
      <Products tone="base" limit={6} backdrop="octagonal" />
      <Brands tone="muted" />
      {/* the navbar quote cta targets #contact */}
      <Contact tone="base" />
    </>
  );
}
