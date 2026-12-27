import { getTranslations } from "next-intl/server";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Container } from "@/common/container/components/Container";
import { SectionHeading } from "@/common/section-header/components/SectionHeading";
import { ProductSplit } from "@/features/shop/product-detail/components/molecules/ProductSplit";
import { Button } from "@/common/call-to-action/components/Button";
import { ProductRating } from "@/common/product-rating/components/ProductRating";
import { ProductGallery } from "@/features/shop/product-detail/components/molecules/ProductGallery";
import { ProductPrice } from "@/features/shop/product-detail/components/molecules/ProductPrice";
import { ProductSpecStrip } from "@/features/shop/product-detail/components/molecules/ProductSpecStrip";
import { ProductAssuranceStrip } from "@/features/shop/product-detail/components/molecules/ProductAssuranceStrip";
import { productDetailData } from "@/data/features/shop/product-detail";
import { company } from "@/data/site";
import { formatPrice } from "@/utils/helpers/price";
import type { ProductOverviewProps, ProductSpecStripKey } from "@/features/shop/product-detail/types";

const { ctaHref, specStrip, assuranceStrip, viewer } = productDetailData;

export const ProductOverview = async ({ product, tone = "base" }: ProductOverviewProps) => {
  const t = await getTranslations("shop");

  /* facts under the price: data value + its i18n label */
  const specRows = specStrip.map((key) => ({
    key,
    label: t(`detail.strip.${key}`),
    /* the data owns the strip; satisfies makes this map match it exactly */
    value: (
      {
        category: t(`categories.${product.category}`),
        unit: t(product.unitKey),
        sku: product.sku,
        /* a warranty in years feeds its number (and the store cover its brand) into the label */
        warranty: t(
          product.warrantyKey,
          "warrantyYears" in product ? { years: product.warrantyYears, name: company.name } : undefined,
        ),
      } satisfies Record<ProductSpecStripKey, string>
    )[key],
  }));

  const title = t(`items.${product.slug}.title`);
  /* each shot travels with the name its thumb button takes */
  const images = [product.image, ...product.gallery].map((src, index, all) => ({
    src,
    label: t(viewer.thumb, { title, index: index + 1, total: all.length }),
  }));

  /* promises under the cta: icon from data, title and description by key */
  const assurances = assuranceStrip.map(({ key, icon }) => ({
    key,
    icon,
    title: t(`detail.assurance.${key}.title`),
    description: t(`detail.assurance.${key}.description`),
  }));

  return (
    <SectionWrapper id="product" tone={tone} backdrop="alternate">
      <Container>
        <ProductSplit
          media={
            <ProductGallery
              images={images}
              title={title}
              description={t(`items.${product.slug}.description`)}
              expandLabel={t(viewer.expand)}
              closeLabel={t(viewer.close)}
              previousLabel={t(viewer.previous)}
              nextLabel={t(viewer.next)}
            />
          }
          heading={
            /* category is not repeated here: the spec strip already carries it */
            /* the data keeps the card's title case, so the eyebrow shouts it here */
            <SectionHeading
              layout="product"
              eyebrow={product.brand.toUpperCase()}
              title={t(`items.${product.slug}.titleLead`)}
              accent={t(`items.${product.slug}.titleAccent`)}
              description={t(`items.${product.slug}.description`)}
            />
          }
          points={
            /* kept as two children: the split's own gap is what separates the rows */
            <>
              <ProductRating
                rating={product.rating}
                label={t("detail.reviewCount", { rating: product.rating, count: product.reviews })}
                size="body"
              />
              <ProductPrice
                priceLabel={formatPrice(product.price)}
                unit={t(product.unitKey)}
                availability={product.availability}
                availabilityLabel={t(`availability.${product.availability}`)}
              />
            </>
          }
          assurances={<ProductAssuranceStrip items={assurances} />}
          stats={<ProductSpecStrip rows={specRows} />}
          action={
            /* calling is covered by the floating contact, so the quote stands alone */
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          }
        />
      </Container>
    </SectionWrapper>
  );
};
