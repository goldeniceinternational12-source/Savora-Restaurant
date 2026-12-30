
import { ChefHat, Heart, Leaf, Award } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <ChefHat size={26} />,
      title: "Passion for Food",
      description:
        "We love creating meals that bring joy to every dining experience.",
    },
    {
      icon: <Leaf size={26} />,
      title: "Fresh Ingredients",
      description:
        "We believe great meals begin with carefully selected ingredients.",
    },
    {
      icon: <Heart size={26} />,
      title: "Made with Care",
      description:
        "Every meal is prepared with attention, creativity, and dedication.",
    },
    {
      icon: <Award size={26} />,
      title: "Quality First",
      description:
        "We strive to make every visit memorable through quality and service.",
    },
  ];

  return (
    <main className="bg-[#fffaf5]">
      <section className="bg-[#211b17] px-5 py-20 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
          Our story
        </p>
        <h1 className="mt-3 text-4xl font-black sm:text-6xl">
          More Than Just Food
        </h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-stone-300">
          We believe that every great meal creates an opportunity to connect,
          celebrate, and make beautiful memories.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 lg:px-8">
        <div className="overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200"
            alt="Restaurant dining atmosphere"
            className="h-[420px] w-full object-cover"
            loading="lazy"
          />
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Welcome to Savora
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-stone-900 sm:text-4xl">
            Bringing people together, one meal at a time.
          </h2>
          <p className="mt-6 leading-8 text-stone-600">
            Savora is built around a simple idea: good food should be
            enjoyable, memorable, and shared. Our menu brings together
            satisfying favourites, refreshing drinks, and delicious treats.
          </p>
          <p className="mt-4 leading-8 text-stone-600">
            From the first order to the last bite, we want every customer
            to enjoy a welcoming experience.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
              What makes us different
            </p>
            <h2 className="mt-3 text-3xl font-black text-stone-900 sm:text-4xl">
              Our values
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-stone-200 p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-orange-100 p-4 text-orange-600">
                  {value.icon}
                </div>
                <h3 className="text-xl font-black text-stone-900">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-500">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
