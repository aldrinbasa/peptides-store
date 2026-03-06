import { useMemo, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import CategoryChips from "../components/CategoryChips";
import SidebarFilters from "../components/SidebarFilters";
import ProductDetailsModal from "../components/ProductDetailsModal";
import { products } from "../data/products";
import type { Product } from "../models/Product";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState<number | "">("");
  const [priceMax, setPriceMax] = useState<number | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("name-asc");

  // NEW: Modal state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ["Skin", "Wellness", "Accessories", "Weight"];

  const toggleCategory = (cat: string) => {
    if (cat === "CLEAR_ALL") return setSelectedCategories([]);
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

        const price = product.price;
        const matchesMin = priceMin === "" ? true : price >= priceMin;
        const matchesMax = priceMax === "" ? true : price <= priceMax;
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

  // NEW: open modal
  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-10">
      {/* Page Header */}
      <section className="max-w-[1600px] mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Products
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          Browse our full catalog of high-quality, lab-tested peptides and
          accessories.
        </p>
      </section>

      {/* Search Bar */}
      <section className="max-w-[1600px] mx-auto">
        <input
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full rounded-xl border border-muted/30 bg-surface/70 px-4 py-3
            text-foreground placeholder:text-muted
            focus:outline-none focus:ring-2 focus:ring-primary/40
          "
        />
      </section>

      {/* Category Chips */}
      <section className="max-w-[1600px] mx-auto">
        <CategoryChips
          categories={categories}
          selected={selectedCategories}
          toggleCategory={toggleCategory}
        />
      </section>

      {/* Content */}
      <section className="max-w-[1600px] mx-auto flex gap-8">
        <aside className="hidden md:block w-64 shrink-0">
          <SidebarFilters
            priceMin={priceMin}
            priceMax={priceMax}
            inStockOnly={inStockOnly}
            sort={sort}
            setPriceMin={setPriceMin}
            setPriceMax={setPriceMax}
            setInStockOnly={setInStockOnly}
            setSort={setSort}
            clearAll={clearAll}
          />
        </aside>

        <div className="flex-1">
          {/* Pass openModal to ProductGrid */}
          <ProductGrid products={filteredProducts} onProductClick={openModal} />
        </div>
      </section>

      {/* Modal */}
      <ProductDetailsModal
        open={isModalOpen}
        setOpen={setIsModalOpen}
        product={selectedProduct}
      />
    </div>
  );
}
