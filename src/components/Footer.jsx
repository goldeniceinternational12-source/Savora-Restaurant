
import { Link } from "react-router-dom";
import { Clock, MapPin, Phone, Utensils } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#211b17] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="rounded-xl bg-orange-600 p-2">
              <Utensils size={21} />
            </span>
            <span className="text-2xl font-black">
              Savora<span className="text-orange-500">.</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-stone-400">
            Good food, great mood. Discover delicious meals prepared with
            quality ingredients and care.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-stone-400">
            <Link className="hover:text-orange-500" to="/">Home</Link>
            <Link className="hover:text-orange-500" to="/menu">Our Menu</Link>
            <Link className="hover:text-orange-500" to="/about">About Us</Link>
            <Link className="hover:text-orange-500" to="/reservations">Reservations</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Opening Hours</h3>
          <div className="flex items-start gap-3 text-sm leading-6 text-stone-400">
            <Clock size={18} className="mt-1 shrink-0 text-orange-500" />
            <p>
              Monday – Sunday
              <br />
              9:00 AM – 10:00 PM
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Contact Information</h3>
          <div className="space-y-4 text-sm text-stone-400">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-orange-500" />
              Your restaurant address
            </p>
            <p className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-orange-500" />
              Your contact number
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} Savora Restaurant. All rights reserved.
      </div>
    </footer>
  );
}
