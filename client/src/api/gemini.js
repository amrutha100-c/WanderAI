import axios from "axios";

const API = "http://localhost:5000";

export const generateTrip = async (tripData) => {
  try {
    const response = await axios.post(
      `${API}/generate-trip`,
      tripData
    );

    return response.data;
  } catch (error) {
    console.error("Error generating trip:", error);
    throw error;
  }
};