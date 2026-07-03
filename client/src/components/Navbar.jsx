function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-10 py-5 backdrop-blur">

      <h1 className="text-3xl font-bold text-cyan-400">
        🌍 WanderAI
      </h1>

      <div className="flex gap-8 text-gray-300">

        <a href="#">Home</a>

        <a href="#">Features</a>

        <a href="#">About</a>

      </div>

      <button className="rounded-lg bg-cyan-500 px-6 py-2 font-semibold hover:bg-cyan-400 transition">

        Get Started

      </button>

    </nav>
  );
}

export default Navbar;