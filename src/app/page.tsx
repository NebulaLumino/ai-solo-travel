"use client";
import { useState } from "react";

export default function SoloTravelPage() {
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [travelerType, setTravelerType] = useState("");
  const [budget, setBudget] = useState("");
  const [safety, setSafety] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a solo travel expert. Create a comprehensive solo travel guide for:

- Destination: ${destination}
- Trip Duration: ${duration}
- Traveler Type: ${travelerType}
- Budget Level: ${budget}
- Safety Priority: ${safety}

Provide a detailed solo travel plan covering:
1. Why ${destination} for Solo Travelers — Best aspects for someone traveling alone
2. Day-by-Day Itinerary — Safe, fun, and social activities for each day
3. Best Areas to Stay — Neighborhood recommendations for solo travelers (safety, social vibe, convenience)
4. Meeting Other Travelers — Best hostels, walking tours, pub crawls, and meetup spots
5. Safety Guide — Area-specific safety tips, trusted taxi apps, emergency numbers, and precautions
6. Budget Breakdown — Estimated daily costs for solo travel at ${budget} level
7. Social Opportunities — How to connect with locals and other travelers
8. Solo-Friendly Restaurants & Cafes — Great spots to eat alone without feeling awkward
9. Photography Tips — Best solo photo spots and how to get great shots of yourself
10. Emotional Wellbeing — Handling loneliness, staying connected home, and making the most of solo time

Format as clear markdown with headers, bullet points, emojis, and specific recommendations.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-cyan-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(190, 90%, 45%)" }}>
            🎒 Solo Travel Guide
          </h1>
          <p className="text-gray-400">Get a complete solo travel plan with safety tips, social spots, and daily itineraries</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800/80 rounded-2xl p-6 space-y-4 shadow-xl mb-8 border border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Lisbon, Thailand, Mexico City" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Trip Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-400 transition">
                <option value="">Select duration</option>
                <option value="Weekend (2-3 days)">Weekend (2-3 days)</option>
                <option value="Short trip (4-7 days)">Short trip (4-7 days)</option>
                <option value="1-2 weeks">1-2 weeks</option>
                <option value="2-4 weeks">2-4 weeks</option>
                <option value="1+ month">1+ month</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Traveler Type</label>
              <select value={travelerType} onChange={e => setTravelerType(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-400 transition">
                <option value="">Select type</option>
                <option value="Social Butterfly — want to meet people">Social Butterfly — want to meet people</option>
                <option value="Independent Explorer — prefer my own company">Independent Explorer — prefer my own company</option>
                <option value="Mix of Both">Mix of Both</option>
                <option value="First-Time Solo Traveler">First-Time Solo Traveler</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Budget Level</label>
              <select value={budget} onChange={e => setBudget(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-400 transition">
                <option value="">Select budget</option>
                <option value="Budget ($30-60/day)">Budget ($30-60/day)</option>
                <option value="Moderate ($60-120/day)">Moderate ($60-120/day)</option>
                <option value="Comfortable ($120-200/day)">Comfortable ($120-200/day)</option>
                <option value="Luxury ($200+/day)">Luxury ($200+/day)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Safety Priority</label>
              <select value={safety} onChange={e => setSafety(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-400 transition">
                <option value="">Select safety priority</option>
                <option value="Very Safety-Conscious — prioritize female-safety, well-lit areas">Very Safety-Conscious — prioritize female-safety, well-lit areas</option>
                <option value="Moderately Cautious">Moderately Cautious</option>
                <option value="Adventurous — willing to take calculated risks">Adventurous — willing to take calculated risks</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(190, 90%, 45%)" }}>
            {loading ? "🎒 Planning Solo Trip..." : "🎒 Generate Solo Travel Guide"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/80 rounded-2xl p-6 shadow-xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(190, 90%, 45%)" }}>Your Solo Travel Guide</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
