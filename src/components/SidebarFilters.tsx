type Props = {
  priceMin: number | "";
  priceMax: number | "";
  inStockOnly: boolean;
  sort: string;
  setPriceMin: (v: number | "") => void;
  setPriceMax: (v: number | "") => void;
  setInStockOnly: (v: boolean) => void;
  setSort: (v: string) => void;
  clearAll: () => void;
};

const formatMoney = (value: number) =>
  value.toLocaleString("en-PH", { maximumFractionDigits: 0 });

export default function SidebarFilters({
  priceMin,
  priceMax,
  inStockOnly,
  sort,
  setPriceMin,
  setPriceMax,
  setInStockOnly,
  setSort,
  clearAll,
}: Props) {
  const MIN = 0;
  const MAX = 50000;
  const STEP = 1000;
  const MIN_DISTANCE = 1000;

  const currentMin = priceMin === "" ? MIN : priceMin;
  const currentMax = priceMax === "" ? MAX : priceMax;

  const handleMinStepperChange = (delta: number) => {
    const newMin = currentMin + delta;
    if (newMin >= MIN && newMin <= currentMax - MIN_DISTANCE) {
      setPriceMin(newMin);
    }
  };

  const handleMaxStepperChange = (delta: number) => {
    const newMax = currentMax + delta;
    if (newMax <= MAX && newMax >= currentMin + MIN_DISTANCE) {
      setPriceMax(newMax);
    }
  };

  return (
    <div className="rounded-2xl border border-muted/20 bg-surface/60 p-6 space-y-6">
      <h3 className="text-lg font-semibold text-foreground">Filters</h3>

      {/* Price Filter */}
      <div className="space-y-3">
        <span className="text-sm font-medium text-muted">Price Range</span>

        {/* Min Price Stepper */}
        <div className="space-y-1">
          <label className="text-xs text-muted/80">Minimum</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleMinStepperChange(-STEP)}
              disabled={currentMin <= MIN}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              −
            </button>
            <div className="flex-1 text-center text-sm font-medium text-foreground bg-surface/50 py-2 rounded-lg border border-muted/20">
              ₱{formatMoney(currentMin)}
            </div>
            <button
              onClick={() => handleMinStepperChange(STEP)}
              disabled={currentMin >= currentMax - MIN_DISTANCE}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              +
            </button>
          </div>
        </div>

        {/* Max Price Stepper */}
        <div className="space-y-1">
          <label className="text-xs text-muted/80">Maximum</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleMaxStepperChange(-STEP)}
              disabled={currentMax <= currentMin + MIN_DISTANCE}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              −
            </button>
            <div className="flex-1 text-center text-sm font-medium text-foreground bg-surface/50 py-2 rounded-lg border border-muted/20">
              ₱{formatMoney(currentMax)}
            </div>
            <button
              onClick={() => handleMaxStepperChange(STEP)}
              disabled={currentMax >= MAX}
              className="px-3 py-2 rounded-lg border border-muted/30 bg-surface/70 text-foreground hover:bg-muted/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* In stock */}
      <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="h-4 w-4 cursor-pointer"
        />
        In stock only
      </label>

      {/* Sort */}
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
