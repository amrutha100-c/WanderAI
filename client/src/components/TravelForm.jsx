import { useState } from "react";
import { generateTrip } from "../api/gemini";
import { FaSpinner } from "react-icons/fa";

function TravelForm() {
  const [tripData, setTripData] = useState({
    destination: "",
    days: "",
    budget: "",
    travelStyle: "Budget",
    travelers: "1",
    interests: [],
  });

  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState("");
  const [image, setImage] = useState("");

  const handleChange = (e) => {
    setTripData({
      ...tripData,
      [e.target.name]: e.target.value,
    });
  };

  const interestOptions = [
    "🏖 Beaches",
    "⛰ Adventure",
    "🍜 Food",
    "🛍 Shopping",
    "🌿 Nature",
    "🌃 Nightlife",
    "🏛 History",
    "📸 Photography",
  ];

  const toggleInterest = (interest) => {
    setTripData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleGenerateTrip = async () => {
    try {
      setLoading(true);

      const result = await generateTrip(tripData);

      setItinerary(result.itinerary);
      setImage(result.image);
    } catch (error) {
  console.error("FULL ERROR:", error);
  console.error("Response:", error.response);
  console.error("Data:", error.response?.data);

  alert(error.response?.data?.error || error.message || "Failed to generate trip.");
} finally {
  setLoading(false);
}
  };

  return (
    <section
      id="travel-form"
      className="relative -mt-8 mx-auto max-w-5xl rounded-3xl bg-slate-900 p-10 shadow-2xl"
    >
      <h2 className="mb-8 text-4xl font-bold">
        Start Planning ✈️
      </h2>

      {/* Destination */}

      <div className="mb-6">
        <label className="mb-2 block text-lg font-medium">
          📍 Destination
        </label>

        <input
          type="text"
          name="destination"
          placeholder="Where do you want to go?"
          value={tripData.destination}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Days */}

      <div className="mb-6">
        <label className="mb-2 block text-lg font-medium">
          📅 Number of Days
        </label>

        <input
          type="number"
          name="days"
          placeholder="5"
          value={tripData.days}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Budget */}

      <div className="mb-6">
        <label className="mb-2 block text-lg font-medium">
          💰 Budget (₹)
        </label>

        <input
          type="number"
          name="budget"
          placeholder="50000"
          value={tripData.budget}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Travel Style */}

      <div className="mb-8">
        <label className="mb-2 block text-lg font-medium">
          🎒 Travel Style
        </label>

        <select
          name="travelStyle"
          value={tripData.travelStyle}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-cyan-400"
        >
          <option>Budget</option>
          <option>Luxury</option>
          <option>Backpacking</option>
          <option>Family</option>
        </select>
      </div>

      {/* Travelers */}

      <div className="mb-8">
        <label className="mb-2 block text-lg font-medium">
          👥 Number of Travelers
        </label>

        <select
          name="travelers"
          value={tripData.travelers}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-cyan-400"
        >
          <option>1</option>
          <option>2</option>
          <option>3</option>
          <option>4+</option>
        </select>
      </div>

      {/* Interests */}

      <div className="mb-8">
        <label className="mb-4 block text-lg font-medium">
          🎯 Interests
        </label>

        <div className="flex flex-wrap gap-3">
          {interestOptions.map((interest) => (
            <button
              key={interest}
              type="button"
              onClick={() => toggleInterest(interest)}
              className={`rounded-full px-4 py-2 transition ${
                tripData.interests.includes(interest)
                  ? "bg-cyan-500 text-white"
                  : "bg-slate-800 text-gray-300 hover:bg-slate-700"
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}

      <button
        type="button"
        onClick={handleGenerateTrip}
        disabled={loading}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 p-5 text-xl font-bold transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin" />
            Generating your dream trip...
          </>
        ) : (
          "Generate AI Trip 🚀"
        )}
      </button>

      {/* Result */}

      {itinerary && (
        <div className="mt-10 rounded-3xl border border-cyan-500/30 bg-slate-900 p-8 shadow-2xl">

            {image && (
  <img
    src={image}
    alt={tripData.destination}
    className="mb-6 h-96 w-full rounded-2xl object-cover"
  />
)}

          <h2 className="mb-6 text-3xl font-bold text-cyan-400">
            ✨ Your AI Travel Plan
          </h2>

          <div className="rounded-xl bg-slate-800 p-6">
            <pre className="whitespace-pre-wrap leading-8 text-gray-300">
              {itinerary}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}

export default TravelForm;