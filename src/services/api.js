const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Fetches all content required to render the home page.
export const getHomeData = async () => {
  const response = await fetch(`${API_URL}/api/home`);

  if (!response.ok) {
    throw new Error("Failed to fetch home data");
  }

  return response.json();
};
