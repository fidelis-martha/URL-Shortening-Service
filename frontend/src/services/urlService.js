const API_URL = "https://url-shortening-service-gk2b.onrender.com";

export async function shortenUrl(url) {
  const response = await fetch(`${API_URL}/shorten`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to shorten URL");
  }

  if (!data.shortUrl) {
    throw new Error("The API did not return a short URL");
  }

  return data.shortUrl;
}