
import { Link } from "react-router-dom";
import { ArrowRight, ChefHat } from "lucide-react";
import Hero from "../components/Hero";
import FoodCard from "../components/FoodCard";
import menuItems from "../data/menuItems";

export default function Home() {
  const popularItems = menuItems.filter((item) => item.popular);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-orange-600">
              <ChefHat size={18} />
              From our kitchen
            </p>
            <h2 className="text-3xl font-black text-stone-900 sm:text-4xl">
              Customer favourites
            </h2>
            <p className="mt-3 max-w-xl text-stone-500">
              Explore some of the meals our customers love most.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 font-bold text-orange-600 hover:text-orange-700"
          >
            View full menu
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {popularItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-orange-600 px-5 py-16 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-100">
          Make it a special occasion
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black sm:text-4xl">
          Good food tastes even better when shared.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-orange-100">
          Plan your next visit and enjoy the Savora experience.
        </p>
        <Link
          to="/reservations"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-orange-700 transition hover:bg-stone-100"
        >
          Reserve a table
          <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
