type Props = {
  categories: string[];
  selected: string[];
  toggleCategory: (cat: string) => void;
};

export default function CategoryChips({
  categories,
  selected,
  toggleCategory,
}: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const active = selected.includes(cat);
        return (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={`px-4 py-2 rounded-full border transition ${
              active
                ? "bg-primary text-surface border-primary"
                : "bg-surface/60 text-foreground border-muted/30 hover:bg-muted/10"
            }`}
          >
            {cat}
          </button>
        );
      })}

      {selected.length > 0 && (
        <button
          onClick={() => toggleCategory("CLEAR_ALL")}
          className="px-4 py-2 rounded-full border border-primary text-primary bg-primary/10 hover:bg-primary/20 transition"
        >
          Clear categories
        </button>
      )}
    </div>
  );
}
