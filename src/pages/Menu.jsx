
import { useMemo, useState } from "react";
import FoodCard from "../components/FoodCard";
import CategoryFilter from "../components/CategoryFilter";
import menuItems from "../data/menuItems";

export default function Menu() {
  const categories = [
    "All",
    ...new Set(menuItems.map((item) => item.category)),
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return menuItems;

    return menuItems.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-[#fffaf5]">
      <section className="bg-[#211b17] px-5 py-16 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
          Discover our flavours
        </p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">
          Explore Our Menu
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-stone-300">
          From delicious starters to satisfying main courses and sweet
          desserts, there is something for everyone.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="mb-8 mt-10 flex items-center justify-between">
          <h2 className="text-2xl font-black text-stone-900">
            {activeCategory === "All" ? "All Meals" : activeCategory}
          </h2>
          <p className="text-sm text-stone-500">
            {filteredItems.length} meal(s) available
          </p>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-stone-500">
            No meals found in this category.
          </p>
        )}
      </section>
    </main>
  );
}
