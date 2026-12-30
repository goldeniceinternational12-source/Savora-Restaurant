
import { useState } from "react";
import { CalendarDays, Clock, Users, CheckCircle2 } from "lucide-react";

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
    date: "",
    time: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="mx-auto text-green-600" size={55} />
        <h2 className="mt-5 text-2xl font-black text-stone-900">
          Request received!
        </h2>
        <p className="mt-3 leading-7 text-stone-600">
          Thank you, {formData.name}. Your reservation request has been
          captured in this demo. A real booking confirmation requires
          connecting a backend.
        </p>
        <button
          onClick={() => {
            setFormData({
              name: "",
              email: "",
              phone: "",
              guests: "2",
              date: "",
              time: "",
              message: "",
            });
            setSubmitted(false);
          }}
          className="mt-6 rounded-full bg-orange-600 px-7 py-3 font-bold text-white hover:bg-orange-700"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-bold text-stone-700">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-stone-700">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-stone-700">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-stone-700">
            Number of Guests
          </label>
          <select
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          >
            {Array.from({ length: 12 }, (_, index) => index + 1).map(
              (number) => (
                <option key={number} value={number}>
                  {number} {number === 1 ? "Guest" : "Guests"}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-bold text-stone-700">
            <CalendarDays size={16} />
            Reservation Date
          </label>
          <input
            type="date"
            name="date"
            min={today}
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-bold text-stone-700">
            <Clock size={16} />
            Reservation Time
          </label>
          <select
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
          >
            <option value="">Select a time</option>
            {[
              "09:00 AM",
              "10:00 AM",
              "11:00 AM",
              "12:00 PM",
              "01:00 PM",
              "02:00 PM",
              "03:00 PM",
              "04:00 PM",
              "05:00 PM",
              "06:00 PM",
              "07:00 PM",
              "08:00 PM",
              "09:00 PM",
            ].map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-stone-700">
          Special Requests (Optional)
        </label>
        <textarea
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          placeholder="Any special occasion or seating preferences?"
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-orange-500"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-orange-600 px-7 py-4 font-bold text-white transition hover:bg-orange-700 sm:w-auto"
      >
        Submit Reservation Request
      </button>
    </form>
  );
}
