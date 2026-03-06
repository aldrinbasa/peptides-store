import * as Dialog from "@radix-ui/react-dialog";
import type { CartItem } from "@/models/CartItem";
import { useCheckoutForm } from "@/hooks/useCheckoutForm";
import { COURIERS, SHIPPING_FEE, TAX_RATE } from "@/constants";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  totalPrice: number;
}

interface OrderSummaryProps {
  items: CartItem[];
  totalPrice: number;
  isSubmitting: boolean;
  grandTotal: number;
  onCancel: () => void;
  onProceed: () => void;
}

function OrderSummary({
  items,
  totalPrice,
  isSubmitting,
  grandTotal,
  onCancel,
  onProceed,
}: OrderSummaryProps) {
  return (
    <div className="lg:col-span-1 bg-gradient-to-b from-primary/5 to-accent/5 border-l border-muted/20 p-6 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-foreground mb-4">Order Summary</h3>

        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
          {items.map((item, idx) => (
            <div
              key={item.product.id}
              className="flex items-start gap-3 pb-3 border-b border-muted/10 last:border-b-0 animate-fade-in"
              style={{ animationDelay: `${0.4 + idx * 0.05}s` }}
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="h-12 w-12 rounded-lg object-cover border border-muted/20"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {item.product.name}
                </p>
                <p className="text-xs text-muted">
                  {item.quantity} × ₱{item.product.price.toFixed(2)}
                </p>
              </div>
              <p className="text-sm font-semibold text-foreground whitespace-nowrap">
                ₱{(item.product.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-3 pt-4 border-t-2 border-muted/20">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span className="font-medium text-foreground">
              ₱{totalPrice.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Shipping</span>
            <span className="font-medium text-foreground">
              ₱{SHIPPING_FEE.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Tax</span>
            <span className="font-medium text-foreground">
              ₱{(totalPrice * TAX_RATE).toFixed(2)}
            </span>
          </div>

          <div className="pt-3 border-t-2 border-muted/20 flex items-center justify-between">
            <span className="font-semibold text-foreground">Total</span>
            <span className="text-2xl font-bold text-primary">
              ₱{grandTotal.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-6 border-t border-muted/20 mt-6">
        <button
          onClick={onCancel}
          disabled={isSubmitting}
          className="w-full rounded-lg border-2 border-muted/20 py-3 font-medium text-foreground transition-all hover:bg-muted/10 hover:border-muted/40 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          onClick={onProceed}
          disabled={isSubmitting}
          className={`w-full rounded-lg py-3 font-bold text-white transition-all transform ${
            isSubmitting
              ? "bg-primary/60 cursor-not-allowed"
              : "bg-primary hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Processing...
            </span>
          ) : (
            "Proceed to Payment"
          )}
        </button>
      </div>
    </div>
  );
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border-2 px-4 py-3 transition-all focus:outline-none ${
    hasError
      ? "border-red-400 bg-red-50/20 focus:border-red-500"
      : "border-muted/20 bg-surface/50 focus:border-primary focus:bg-surface"
  }`;

export function CheckoutModal({
  open,
  onClose,
  items,
  totalPrice,
}: CheckoutModalProps) {
  const {
    fields,
    courier,
    setCourier,
    voucher,
    setVoucher,
    errors,
    isSubmitting,
    handleFieldChange,
    handleProceed,
    grandTotal,
  } = useCheckoutForm(items, totalPrice, onClose);

  return (
    <Dialog.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="animate-overlay fixed inset-0 z-49 bg-black/40" />

        <Dialog.Content className="animate-modal-scale fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-6xl -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-surface border border-muted/20 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 max-h-[90vh] overflow-y-auto">
            <div className="lg:col-span-2 p-8 space-y-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <Dialog.Title className="text-3xl font-bold text-foreground">
                    Complete Your Order
                  </Dialog.Title>
                  <p className="text-sm text-muted mt-1">
                    Fill in your details to proceed with checkout
                  </p>
                </div>
                <Dialog.Close className="rounded-full p-2 text-muted hover:text-foreground hover:bg-surface/60 transition">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </Dialog.Close>
              </div>

              {/* Step 1: Customer Info */}
              <div className="space-y-3 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">1</div>
                  <h3 className="text-lg font-semibold text-foreground">Customer Information</h3>
                </div>

                <div className="space-y-3 ml-11">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                    <input
                      className={inputClass(!!errors.fullName)}
                      placeholder="John Doe"
                      value={fields.fullName}
                      onChange={(e) => handleFieldChange("fullName", e.target.value)}
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Contact Number *</label>
                    <input
                      className={inputClass(!!errors.contactNumber)}
                      placeholder="+63 9XX XXX XXXX"
                      value={fields.contactNumber}
                      onChange={(e) => handleFieldChange("contactNumber", e.target.value)}
                    />
                    {errors.contactNumber && <p className="text-xs text-red-500 mt-1">{errors.contactNumber}</p>}
                  </div>
                </div>
              </div>

              {/* Step 2: Address */}
              <div className="space-y-3 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">2</div>
                  <h3 className="text-lg font-semibold text-foreground">Delivery Address</h3>
                </div>

                <div className="space-y-3 ml-11">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Street Address *</label>
                    <input className={inputClass(!!errors.street)} placeholder="123 Main Street" value={fields.street} onChange={(e) => handleFieldChange("street", e.target.value)} />
                    {errors.street && <p className="text-xs text-red-500 mt-1">{errors.street}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Barangay *</label>
                    <input className={inputClass(!!errors.barangay)} placeholder="Barangay Name" value={fields.barangay} onChange={(e) => handleFieldChange("barangay", e.target.value)} />
                    {errors.barangay && <p className="text-xs text-red-500 mt-1">{errors.barangay}</p>}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">City *</label>
                      <input className={inputClass(!!errors.city)} placeholder="City" value={fields.city} onChange={(e) => handleFieldChange("city", e.target.value)} />
                      {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Region *</label>
                      <input className={inputClass(!!errors.region)} placeholder="Region" value={fields.region} onChange={(e) => handleFieldChange("region", e.target.value)} />
                      {errors.region && <p className="text-xs text-red-500 mt-1">{errors.region}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Zip Code *</label>
                      <input className={inputClass(!!errors.zip)} placeholder="1200" value={fields.zip} onChange={(e) => handleFieldChange("zip", e.target.value)} />
                      {errors.zip && <p className="text-xs text-red-500 mt-1">{errors.zip}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Shipping & Promo */}
              <div className="space-y-3 animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">3</div>
                  <h3 className="text-lg font-semibold text-foreground">Shipping & Promo</h3>
                </div>

                <div className="space-y-3 ml-11">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Courier Service</label>
                    <select
                      value={courier}
                      onChange={(e) => setCourier(e.target.value)}
                      className="w-full rounded-lg border-2 border-muted/20 bg-surface/50 px-4 py-3 transition-all focus:outline-none focus:border-primary focus:bg-surface"
                    >
                      {COURIERS.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Voucher Code (Optional)</label>
                    <input
                      className="w-full rounded-lg border-2 border-muted/20 bg-surface/50 px-4 py-3 transition-all focus:outline-none focus:border-primary focus:bg-surface"
                      placeholder="Enter promo code"
                      value={voucher}
                      onChange={(e) => setVoucher(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            <OrderSummary
              items={items}
              totalPrice={totalPrice}
              isSubmitting={isSubmitting}
              grandTotal={grandTotal}
              onCancel={onClose}
              onProceed={handleProceed}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
