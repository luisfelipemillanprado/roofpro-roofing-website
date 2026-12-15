"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SearchBar } from "@/features/shop/catalog/components/molecules/SearchBar";
import { CategoryStrip } from "@/features/shop/catalog/components/molecules/CategoryStrip";
import { SortDropdown } from "@/features/shop/catalog/components/molecules/SortDropdown";
import { ProductCardList } from "@/common/product-card/components/ProductCardList";
import { useShopResults } from "@/utils/hooks/shop/useShopResults";
import type { ShopBrowserProps } from "@/features/shop/catalog/types";

export const ShopBrowser = ({
  items,
  categories,
  viewLabel,
  searchLabel,
  searchPlaceholder,
  searchSubmitLabel,
  sortLabel,
  sortOptions,
}: ShopBrowserProps) => {
  const t = useTranslations("shop.search");
  const [category, setCategory] = useState(categories[0]!.key);
  /* query is what the box holds; search is what the list has been told to use */
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(sortOptions[0]!.value);
  /* once the shopper filters, searches or sorts, the grid swaps cards at once instead of replaying the entrance */
  const [browsed, setBrowsed] = useState(false);

  const results = useShopResults({
    items,
    category,
    defaultCategory: categories[0]!.key,
    search,
    sort,
  });

  return (
    <div className="grid gap-10 sm:gap-11 md:gap-12">
      {/* search takes the row, sort rides beside it from md */}
      <div className="grid gap-10 sm:gap-11 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
        <SearchBar
          value={query}
          onChange={(next) => {
            setQuery(next);
            /* an empty box drops the search, however it was emptied */
            if (next === "") {
              setSearch("");
              setBrowsed(true);
            }
          }}
          onSubmit={() => {
            setSearch(query);
            setBrowsed(true);
          }}
          label={searchLabel}
          placeholder={searchPlaceholder}
          submitLabel={searchSubmitLabel}
        />
        {/* centred while it owns the line; on a phone the control nearly fills the row anyway */}
        <div className="grid sm:justify-center">
          <SortDropdown
            label={sortLabel}
            value={sort}
            options={sortOptions}
            onChange={(next) => {
              setSort(next);
              setBrowsed(true);
            }}
          />
        </div>
      </div>
      <CategoryStrip
        categories={categories}
        active={results.category}
        /* the box belongs to whoever types in it: a category drops the filter, not the text */
        onSelect={(key) => {
          setCategory(key);
          setSearch("");
          setBrowsed(true);
        }}
      />
      <ProductCardList cards={results.items} viewLabel={viewLabel} instant={browsed} />
      {/* screen readers hear what the grid now holds; a missed search falls back silently, as on screen */}
      <p role="status" className="sr-only">
        {search.trim() !== "" && results.category !== null
          ? ""
          : t("results", { count: results.items.length })}
      </p>
    </div>
  );
};
