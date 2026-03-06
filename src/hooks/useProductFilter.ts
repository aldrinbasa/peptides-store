import { useMemo, useState } from "react";
import { products } from "@/data/products";
import {
  CLEAR_CATEGORIES_SENTINEL,
  PRODUCT_CATEGORIES,
} from "@/constants";

export function useProductFilter() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState<number | "">("");
  const [priceMax, setPriceMax] = useState<number | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("name-asc");

  const toggleCategory = (cat: string) => {
    if (cat === CLEAR_CATEGORIES_SENTINEL) {
      setSelectedCategories([]);
      return;
    }
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(search.toLowerCase()) ||
          product.description.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
          selectedCategories.length === 0
            ? true
            : selectedCategories.some((cat) =>
                product.category?.toLowerCase().includes(cat.toLowerCase()),
              );

        const matchesMin = priceMin === "" ? true : product.price >= priceMin;
        const matchesMax = priceMax === "" ? true : product.price <= priceMax;
        const matchesStock = inStockOnly ? product.inStock : true;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesMin &&
          matchesMax &&
          matchesStock
        );
      })
      .sort((a, b) => {
        if (sort === "name-asc") return a.name.localeCompare(b.name);
        if (sort === "name-desc") return b.name.localeCompare(a.name);
        if (sort === "price-asc") return a.price - b.price;
        return b.price - a.price;
      });
  }, [search, selectedCategories, priceMin, priceMax, inStockOnly, sort]);

  const clearAll = () => {
    setSearch("");
    setSelectedCategories([]);
    setPriceMin("");
    setPriceMax("");
    setInStockOnly(false);
    setSort("name-asc");
  };

  return {
    search,
    setSearch,
    selectedCategories,
    priceMin,
    setPriceMin,
    priceMax,
    setPriceMax,
    inStockOnly,
    setInStockOnly,
    sort,
    setSort,
    filteredProducts,
    clearAll,
    toggleCategory,
    categories: PRODUCT_CATEGORIES,
  };
}
