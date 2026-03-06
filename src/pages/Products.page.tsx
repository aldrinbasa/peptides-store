import { useState } from "react";
import { ProductGrid } from "@/features/products/ProductGrid";
import { CategoryChips } from "@/features/products/CategoryChips";
import { SidebarFilters } from "@/features/products/SidebarFilters";
import { ProductDetailsModal } from "@/features/products/ProductDetailsModal";
import type { Product } from "@/models/Product";
import { useProductFilter } from "@/hooks/useProductFilter";

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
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
    categories,
  } = useProductFilter();

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-10">
      <section className="max-w-[1600px] mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Products</h1>
        <p className="text-muted mt-2 max-w-2xl">
          Browse our full catalog of high-quality, lab-tested peptides and accessories.
        </p>
      </section>

      <section className="max-w-[1600px] mx-auto">
        <input
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-muted/30 bg-surface/70 px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </section>

      <section className="max-w-[1600px] mx-auto">
        <CategoryChips
          categories={categories}
          selected={selectedCategories}
          toggleCategory={toggleCategory}
        />
      </section>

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
          <ProductGrid products={filteredProducts} onProductClick={openModal} />
        </div>
      </section>

      <ProductDetailsModal
        open={isModalOpen}
        setOpen={setIsModalOpen}
        product={selectedProduct}
      />
    </div>
  );
}
