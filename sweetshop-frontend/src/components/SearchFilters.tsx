type Props = {
  name: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  onChange: (field: string, value: string) => void;
  onSearch: () => void;
  onReset: () => void;
};

const categories = ["Chocolate", "Candy", "Gummy", "Traditional", "Other"];

export default function SearchFilters({
  name,
  category,
  minPrice,
  maxPrice,
  onChange,
  onSearch,
  onReset,
}: Props) {
  return (
    <div className="card mb-4 flex flex-col gap-3 md:flex-row md:items-end">
      <div className="flex-1 space-y-1">
        <label className="text-xs text-slate-400">Name</label>
        <input
          className="input"
          placeholder="Search by name..."
          value={name}
          onChange={(e) => onChange("name", e.target.value)}
        />
      </div>
      <div className="w-full space-y-1 md:w-48">
        <label className="text-xs text-slate-400">Category</label>
        <select
          className="input"
          value={category}
          onChange={(e) => onChange("category", e.target.value)}
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-2">
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Min Price</label>
          <input
            className="input"
            type="number"
            value={minPrice}
            onChange={(e) => onChange("minPrice", e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-slate-400">Max Price</label>
          <input
            className="input"
            type="number"
            value={maxPrice}
            onChange={(e) => onChange("maxPrice", e.target.value)}
          />
        </div>
      </div>
      <div className="flex gap-2">
        <button className="btn-primary mt-1" onClick={onSearch}>
          Search
        </button>
        <button
          className="mt-1 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:bg-slate-800"
          onClick={onReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
