import { SectionHeader } from "@/common/section-header/components/SectionHeader";
import { RatingBadge } from "@/common/rating-badge/components/RatingBadge";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Button } from "@/common/call-to-action/components/Button";
import { ProductCardList } from "@/common/product-card/components/ProductCardList";
import { getTranslations } from "next-intl/server";
import { productsData } from "@/data/shared-sections/products";
import { shopProductsData } from "@/data/features/shop/products";
import { googleRatingData } from "@/data/shared-sections/google-rating";
import { formatPrice } from "@/utils/helpers/price";
import type { ProductsProps } from "@/shared-sections/products/types";
import { Container } from "@/common/container/components/Container";

const { heading, badge, ctaHref, featured } = productsData;
const { items } = shopProductsData;
const { logo } = googleRatingData;

export const Products = async ({ tone = "muted", limit, backdrop = "shingles" }: ProductsProps) => {
  const t = await getTranslations("products");
  const tShop = await getTranslations("shop");
  /* teaser of the shop catalog: product data and labels read from the shop on purpose */
  /* limit: how many of the picks a route shows; flatMap drops a slug the catalog no longer carries */
  const products = featured
    .slice(0, limit)
    .flatMap((slug) => items.filter((item) => item.slug === slug))
    .map((product) => ({
      slug: product.slug,
      /* every arrow leads to the shop; only the shop opens each detail */
      href: ctaHref.href,
      title: tShop(`items.${product.slug}.title`),
      cardTitle: tShop(`items.${product.slug}.cardTitle`),
      brand: product.brand,
      image: product.image,
      priceLabel: formatPrice(product.price),
      unit: tShop(product.unitKey),
      rating: product.rating,
      ratingLabel: tShop("reviewCount", { rating: product.rating, count: product.reviews }),
      availability: product.availability,
      availabilityLabel: tShop(`availability.${product.availability}`),
    }));

  return (
    <SectionWrapper id="products" tone={tone} backdrop={backdrop}>
      <Container>
        <div className="grid gap-13">
          <SectionHeader
            eyebrow={t(heading.eyebrow)}
            title={t(heading.titleLead)}
            accent={t(heading.titleAccent)}
            description={t(heading.description)}
            badge={<RatingBadge score={badge.score} logo={logo} caption={`${badge.count} ${t(badge.key)}`} />}
          >
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          </SectionHeader>

          <ProductCardList
            cards={products}
            viewLabel={t("action.viewShop")}
            trimLastOnMobile={products.length === 6}
          />
        </div>
      </Container>
    </SectionWrapper>
  );
};
