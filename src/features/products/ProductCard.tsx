import type { Product } from "@/models/Product";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const isOutOfStock = product.inStock === false;

  return (
    <div
      onClick={onClick}
      className={`
        group relative rounded-2xl border overflow-hidden
        transition-shadow duration-300
        ${isOutOfStock ? "border-muted/30 bg-muted/10 opacity-70" : "border-muted/20 bg-surface/60 shadow-sm hover:shadow-2xl"}
      `}
    >
      {!isOutOfStock && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary-dark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}

      {isOutOfStock && (
        <div className="absolute top-3 right-3 z-20">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-500 border border-red-500/30">
            OUT OF STOCK
          </span>
        </div>
      )}

      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={`
            w-full h-full object-cover
            transform transition-transform duration-500
            ${isOutOfStock ? "" : "group-hover:scale-105"}
          `}
        />
      </div>

      <div className="p-5 space-y-2 relative z-10">
        <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>

        <p className="text-sm text-muted line-clamp-2">{product.description}</p>

        <p className={`text-xs font-medium ${isOutOfStock ? "text-red-400" : "text-green-400"}`}>
          {isOutOfStock ? "Out of stock" : "In stock"}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-primary font-bold">
            ₱
            {product.price.toLocaleString("en-PH", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>

          <button
            disabled={isOutOfStock}
            className={`px-4 py-2 rounded-xl border bg-primary/10 text-primary font-semibold transition transform duration-200
              ${isOutOfStock ? "opacity-40 cursor-not-allowed" : "group-hover:bg-primary/20 group-hover:-translate-y-1"}`}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
