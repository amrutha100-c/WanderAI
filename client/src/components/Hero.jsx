import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="px-8 py-16 text-center">

      <div className="mx-auto max-w-4xl">

        <h1 className="text-6xl font-extrabold leading-tight">

          Plan Your Dream Trip

          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            with Artificial Intelligence
          </span>

        </h1>

        <p className="mt-8 text-xl text-gray-300">

          Generate personalized travel itineraries,
          discover hidden gems,
          estimate budgets,
          and pack smarter —
          all powered by AI.

        </p>

        <div className="mt-12 flex justify-center gap-5">

          <button
  onClick={() =>
    document
      .getElementById("travel-form")
      ?.scrollIntoView({ behavior: "smooth" })
  }
  className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4 font-bold shadow-lg transition hover:scale-105"
>
  Plan My Trip 🚀
</button>

          <button className="flex items-center gap-2 rounded-xl border border-cyan-500 px-8 py-4 hover:bg-cyan-500/20 transition">

            Learn More

            <FaArrowRight />

          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;