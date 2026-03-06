import {
  PRICE_FILTER_MAX,
  PRICE_FILTER_MIN,
  PRICE_FILTER_MIN_DISTANCE,
  PRICE_FILTER_STEP,
} from "@/constants";

interface SidebarFiltersProps {
  priceMin: number | "";
  priceMax: number | "";
  inStockOnly: boolean;
  sort: string;
  setPriceMin: (v: number | "") => void;
  setPriceMax: (v: number | "") => void;
  setInStockOnly: (v: boolean) => void;
  setSort: (v: string) => void;
  clearAll: () => void;
}

const formatMoney = (value: number) =>
  value.toLocaleString("en-PH", { maximumFractionDigits: 0 });

export function SidebarFilters({
  priceMin,
  priceMax,
  inStockOnly,
  sort,
  setPriceMin,
  setPriceMax,
  setInStockOnly,
  setSort,
  clearAll,
}: SidebarFiltersProps) {
  const currentMin = priceMin === "" ? PRICE_FILTER_MIN : priceMin;
  const currentMax = priceMax === "" ? PRICE_FILTER_MAX : priceMax;

  const handleMinStep = (delta: number) => {
    const next = currentMin + delta;
    if (next >= PRICE_FILTER_MIN && next <= currentMax - PRICE_FILTER_MIN_DISTANCE) {
      setPriceMin(next);
    }
  };

  const handleMaxStep = (delta: number) => {
    const next = currentMax + delta;
    if (next <= PRICE_FILTER_MAX && next >= currentMin + PRICE_FILTER_MIN_DISTANCE) {
      setPriceMax(next);
    }
  };

  return (
    <div className="rounded-2xl border border-muted/20 bg-surface/60 p-6 space-y-6">
      <h3 className="text-lg font-semibold text-foreground">Filters</h3>

      <div className="space-y-3">
        <span className="text-sm font-medium text-muted">Price Range</span>

        <div className="space-y-1">
          <label className="text-xs text-muted/80">Minimum</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleMinStep(-PRICE_FILTER_STEP)}
              disabled={currentMin <= PRICE_FILTER_MIN}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              −
            </button>
            <div className="flex-1 text-center text-sm font-medium text-foreground bg-surface/50 py-2 rounded-lg border border-muted/20">
              ₱{formatMoney(currentMin)}
            </div>
            <button
              onClick={() => handleMinStep(PRICE_FILTER_STEP)}
              disabled={currentMin >= currentMax - PRICE_FILTER_MIN_DISTANCE}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              +
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted/80">Maximum</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleMaxStep(-PRICE_FILTER_STEP)}
              disabled={currentMax <= currentMin + PRICE_FILTER_MIN_DISTANCE}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              −
            </button>
            <div className="flex-1 text-center text-sm font-medium text-foreground bg-surface/50 py-2 rounded-lg border border-muted/20">
              ₱{formatMoney(currentMax)}
            </div>
            <button
              onClick={() => handleMaxStep(PRICE_FILTER_STEP)}
              disabled={currentMax >= PRICE_FILTER_MAX}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="h-4 w-4 cursor-pointer"
        />
        In stock only
      </label>

      <div className="space-y-2">
        <span className="text-sm font-medium text-muted">Sort</span>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full rounded-xl border border-muted/30 bg-surface/70 px-3 py-2 text-sm text-foreground cursor-pointer"
        >
          <option value="name-asc">Name A → Z</option>
          <option value="name-desc">Name Z → A</option>
          <option value="price-asc">Price low → high</option>
          <option value="price-desc">Price high → low</option>
        </select>
      </div>

      <button
        onClick={clearAll}
        className="w-full rounded-xl border border-primary bg-primary/10 text-primary py-2 hover:bg-primary/20 transition"
      >
        Clear all
      </button>
    </div>
  );
}
