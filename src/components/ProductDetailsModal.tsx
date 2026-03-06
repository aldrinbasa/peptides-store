import * as Dialog from "@radix-ui/react-dialog";
import type { Product } from "../models/Product";
import { useCart } from "../context/useCart";
import { useState } from "react";

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  product: Product | null;
};

const formatMoney = (value: number) =>
  value.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// Inner component that handles the modal content - resets when product changes
function ModalContent({
  product,
  setOpen,
}: {
  product: Product;
  setOpen: (v: boolean) => void;
}) {
  const { addToCart, openCart } = useCart();
  const [qty, setQty] = useState(1);

  const isOutOfStock = !product.inStock;

  const handleAddToCart = () => {
    addToCart(product, qty);
    openCart();
    setOpen(false);
  };

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="animate-overlay fixed inset-0 z-49 bg-black/40" />

      <Dialog.Content className="animate-modal-scale fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-surface border border-muted/20 shadow-2xl">
        <Dialog.Close className="absolute right-6 top-6 z-10 rounded-full p-2 text-muted hover:text-foreground hover:bg-surface/60 transition">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </Dialog.Close>

        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl">
          <div className="relative bg-gradient-to-br from-primary/10 via-accent/10 to-[#314cb6]/10 p-6 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain rounded-2xl"
            />

            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] rounded-2xl flex items-center justify-center">
                <span className="px-6 py-3 rounded-full text-sm font-bold bg-red-500 text-white shadow-lg">
                  OUT OF STOCK
                </span>
              </div>
            )}
          </div>

          <div className="p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <Dialog.Title className="text-3xl font-bold text-foreground">
                {product.name}
              </Dialog.Title>

              <div className="inline-flex">
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                    isOutOfStock
                      ? "bg-red-100 text-red-700 border border-red-200"
                      : "bg-green-100 text-green-700 border border-green-200"
                  }`}
                >
                  {isOutOfStock ? "✕ Out of Stock" : "✓ In Stock"}
                </span>
              </div>

              <Dialog.Description className="text-sm text-muted leading-relaxed">
                {product.description}
              </Dialog.Description>
            </div>

            <div className="space-y-5 pt-6 border-t border-muted/20">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-muted">Quantity</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQty((v) => Math.max(1, v - 1))}
                    className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 hover:bg-muted/10 transition"
                    disabled={qty <= 1}
                  >
                    −
                  </button>

                  <div className="w-12 text-center text-sm font-semibold bg-surface/50 border border-muted/20 rounded-lg">
                    {qty}
                  </div>

                  <button
                    onClick={() => setQty((v) => v + 1)}
                    className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 hover:bg-muted/10 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-primary">
                  ₱{formatMoney(product.price * qty)}
                </span>
                <span className="text-muted text-sm">PHP</span>
              </div>

              <button
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-200 transform ${
                  isOutOfStock
                    ? "bg-muted/20 text-muted cursor-not-allowed"
                    : "bg-primary text-white hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
                }`}
              >
                {isOutOfStock ? "Currently Unavailable" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export default function ProductDetailsModal({ open, setOpen, product }: Props) {
  if (!product) return null;

  return (
    <Dialog.Root key={product.id} open={open} onOpenChange={setOpen}>
      <ModalContent product={product} setOpen={setOpen} />
    </Dialog.Root>
  );
}
