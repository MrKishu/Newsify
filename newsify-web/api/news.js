// Vercel serverless function. The API key stays on the server.
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GNEWS_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "Server API key is not configured" });

  const category = typeof req.query.category === "string" ? req.query.category : "";
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const allowed = new Set(["general", "world", "technology", "business", "sports", "entertainment", "science", "health"]);
  const params = new URLSearchParams({ lang: "en", max: "10", apikey: apiKey });
  let endpoint;

  if (query) {
    if (query.length < 2 || query.length > 100) return res.status(400).json({ error: "Search query must be 2 to 100 characters" });
    params.set("q", query);
    endpoint = "https://gnews.io/api/v4/search";
  } else {
    if (!allowed.has(category)) return res.status(400).json({ error: "Invalid news category" });
    params.set("category", category);
    params.set("country", "in");
    endpoint = "https://gnews.io/api/v4/top-headlines";
  }

  try {
    const upstream = await fetch(`${endpoint}?${params.toString()}`);
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: "GNews request failed. Check the key, plan and request limit." });
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: "Unable to contact news provider" });
  }
}
