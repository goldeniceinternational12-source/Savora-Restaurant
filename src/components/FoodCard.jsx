
import { Plus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function FoodCard({ item }) {
  const { addToCart } = useCart();

  return (
    <article className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-stone-100">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {item.popular && (
          <span className="absolute left-4 top-4 rounded-full bg-orange-600 px-3 py-1.5 text-xs font-bold text-white">
            Popular
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-600">
          {item.category}
        </p>

        <h3 className="mb-2 text-xl font-extrabold text-stone-900">
          {item.name}
        </h3>

        <p className="min-h-12 text-sm leading-6 text-stone-500">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-lg font-black text-stone-900">
            {formatCurrency(item.price)}
          </span>

          <button
            onClick={() => addToCart(item)}
            className="flex items-center gap-2 rounded-full bg-stone-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <Plus size={17} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
