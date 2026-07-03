import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TravelForm from "../components/TravelForm";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
        <div className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[140px]" />
      <Navbar />
      <Hero />
      <TravelForm />
      <Footer />
    </div>
  );
}

export default Home;