
export default function CategoryFilter({
  categories,
  activeCategory,
  onChange,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`rounded-full px-6 py-3 text-sm font-bold transition ${
            activeCategory === category
              ? "bg-orange-600 text-white shadow-lg shadow-orange-600/20"
              : "border border-stone-200 bg-white text-stone-600 hover:border-orange-600 hover:text-orange-600"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
