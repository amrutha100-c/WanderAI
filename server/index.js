import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("🚀 WanderAI Backend is Running!");
});

app.post("/generate-trip", async (req, res) => {
  console.log("Request received");
  console.log(req.body);
  try {
    const {
      destination,
      days,
      budget,
      travelStyle,
      travelers,
      interests = [],
    } = req.body;

    const prompt = `
You are a professional travel planner.

Create a ${days}-day trip to ${destination}.

Budget: ${budget}
Travel Style: ${travelStyle}
Travelers: ${travelers}
Interests: ${interests.join(", ")}

Include:

1. Day-wise itinerary
2. Budget estimate
3. Packing list
4. Travel tips

Format it nicely using headings and bullet points.
`;

    console.log("📤 Sending request to Gemini...");

    const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
});

console.log("✅ Gemini Response:");
console.log(response.text);

// Fetch destination image from Pexels
const imageResponse = await axios.get(
  `https://api.pexels.com/v1/search?query=${destination}&per_page=1`,
  {
    headers: {
      Authorization: process.env.PEXELS_API_KEY,
    },
  }
);

const image =
  imageResponse.data.photos.length > 0
    ? imageResponse.data.photos[0].src.large2x
    : "";

// Send both itinerary and image to frontend
res.json({
  itinerary: response.text,
  image,
});

  } catch (error) {
    console.error("❌ ERROR:");
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});