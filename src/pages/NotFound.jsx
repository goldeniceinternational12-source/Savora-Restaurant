
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#fffaf5] px-5 text-center">
      <div>
        <p className="text-8xl font-black text-orange-600">404</p>
        <h1 className="mt-5 text-3xl font-black text-stone-900">
          Page Not Found
        </h1>
        <p className="mt-4 text-stone-500">
          Sorry, the page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-600 px-7 py-4 font-bold text-white transition hover:bg-orange-700"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
