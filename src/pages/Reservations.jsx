
import { CalendarDays, Clock, Users } from "lucide-react";
import ReservationForm from "../components/ReservationForm";

export default function Reservations() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">
      <section className="bg-[#211b17] px-5 py-16 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
          Your table is waiting
        </p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">
          Make a Reservation
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-stone-300">
          Planning a date, family dinner, or special celebration? Send us
          your reservation request.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Dine with us
          </p>
          <h2 className="mt-3 text-3xl font-black text-stone-900">
            An experience worth sharing.
          </h2>
          <p className="mt-5 leading-8 text-stone-600">
            At Savora, we believe that good food brings people together.
            Whether you're visiting with friends, family, or colleagues,
            we're excited to be part of your experience.
          </p>

          <div className="mt-9 space-y-6">
            <div className="flex gap-4">
              <span className="rounded-xl bg-orange-100 p-3 text-orange-600">
                <CalendarDays size={23} />
              </span>
              <div>
                <h3 className="font-bold text-stone-900">Plan ahead</h3>
                <p className="mt-1 text-sm text-stone-500">
                  Choose your preferred date for your visit.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="rounded-xl bg-orange-100 p-3 text-orange-600">
                <Clock size={23} />
              </span>
              <div>
                <h3 className="font-bold text-stone-900">Choose your time</h3>
                <p className="mt-1 text-sm text-stone-500">
                  Select a convenient dining time.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="rounded-xl bg-orange-100 p-3 text-orange-600">
                <Users size={23} />
              </span>
              <div>
                <h3 className="font-bold text-stone-900">Bring your people</h3>
                <p className="mt-1 text-sm text-stone-500">
                  Tell us how many guests will be joining you.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9">
          <h2 className="mb-2 text-2xl font-black text-stone-900">
            Reservation Details
          </h2>
          <p className="mb-8 text-sm text-stone-500">
            Complete the form below to submit your request.
          </p>
          <ReservationForm />
        </div>
      </section>
    </main>
  );
}
