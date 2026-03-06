import * as Dialog from "@radix-ui/react-dialog";
import React, { useState } from "react";
import { useCart } from "../context/useCart";
import CheckoutModal from "./CheckoutModal";

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    items,
    totalItems,
    clearCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const handleCheckoutOpen = () => {
    setIsCheckoutOpen(true);
    closeCart();
  };

  return (
    <Dialog.Root
      open={isCartOpen}
      onOpenChange={(open) => (!open ? closeCart() : null)}
    >
      <Dialog.Portal>
        {/* Overlay */}
        <Dialog.Overlay className="fixed inset-0 z-49 bg-black/40 animate-overlay" />

        {/* Drawer */}
        <Dialog.Content className="fixed right-0 top-0 z-50 h-full w-[420px] bg-surface border-l border-muted/40 shadow-2xl p-6 animate-slide-in">
          {/* HEADER */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">Cart</h2>
              <p className="text-xs text-muted">
                {totalItems} item{totalItems !== 1 && "s"}
              </p>
            </div>

            <button
              onClick={closeCart}
              className="rounded-xl px-3 py-2 text-sm bg-muted/10 hover:bg-muted/20 hover:-translate-y-0.5 active:translate-y-0 transition shadow-sm hover:shadow-md"
            >
              Close
            </button>
          </div>

          {/* ITEMS */}
          <div className="max-h-[60vh] space-y-4 overflow-y-auto pr-1">
            {items.length === 0 ? (
              /* EMPTY STATE */
              <div className="flex h-full flex-col items-center justify-center text-center py-20">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary text-2xl font-bold">
                  🛒
                </div>
                <p className="font-semibold text-foreground">
                  Your cart is empty
                </p>
                <p className="text-sm text-muted mt-1">
                  Add products to get started
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="rounded-2xl border border-muted/20 bg-surface/60 p-4 space-y-3"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-14 w-14 rounded-xl object-cover border border-muted/20"
                      />

                      <div>
                        <div className="text-sm font-semibold text-foreground">
                          {item.product.name}
                        </div>
                        <div className="text-xs text-muted">
                          ₱{item.product.price.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-xs font-medium text-red-500 hover:text-red-600 hover:underline transition"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Quantity + price */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="h-8 w-8 rounded-lg border border-muted/30 bg-surface/70 hover:bg-muted/10 hover:-translate-y-0.5 active:translate-y-0 transition shadow-sm"
                      >
                        −
                      </button>

                      <div className="w-10 text-center text-sm font-semibold">
                        {item.quantity}
                      </div>

                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="h-8 w-8 rounded-lg border border-muted/30 bg-surface/70 hover:bg-muted/10 hover:-translate-y-0.5 active:translate-y-0 transition shadow-sm"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-sm font-bold text-foreground">
                      ₱{(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* FOOTER */}
          <div className="mt-6 space-y-4 border-t border-muted/20 pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Total</span>
              <span className="text-lg font-bold text-foreground">
                ₱{totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              disabled={items.length === 0}
              onClick={handleCheckoutOpen}
              className="w-full rounded-2xl bg-primary py-3 text-white font-bold hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Checkout
            </button>

            <button
              onClick={clearCart}
              disabled={items.length === 0}
              className="w-full rounded-2xl border border-muted/20 py-3 text-sm hover:bg-muted/10 hover:-translate-y-0.5 active:translate-y-0 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear cart
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
      <CheckoutModal
        open={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={items}
        totalPrice={totalPrice}
      />
    </Dialog.Root>
  );
}
