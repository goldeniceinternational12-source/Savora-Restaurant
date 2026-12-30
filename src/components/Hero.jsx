
import { ArrowRight, CalendarDays, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#211b17] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm font-semibold text-orange-300">
            <Star size={15} fill="currentColor" />
            Delicious moments, made fresh
          </div>

          <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Good food.
            <span className="block text-orange-500">Great mood.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-stone-300">
            Discover delicious meals, fresh ingredients, and unforgettable
            flavours. Your next favourite meal is waiting at Savora.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-7 py-4 font-bold text-white transition hover:bg-orange-500"
            >
              Explore our menu
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/reservations"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-stone-900"
            >
              <CalendarDays size={18} />
              Book a table
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl font-black">Fresh</p>
              <p className="mt-1 text-sm text-stone-400">Quality ingredients</p>
            </div>
            <div>
              <p className="text-2xl font-black">Tasty</p>
              <p className="mt-1 text-sm text-stone-400">Made with care</p>
            </div>
            <div>
              <p className="text-2xl font-black">Savora</p>
              <p className="mt-1 text-sm text-stone-400">Made for food lovers</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-full bg-orange-600/20 blur-3xl" />
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200"
            alt="A beautifully presented restaurant meal"
            className="relative h-[390px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[520px]"
          />
          <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-5 text-stone-900 shadow-xl sm:left-[-20px]">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
              The Savora experience
            </p>
            <p className="mt-1 text-lg font-black">Every bite matters.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
