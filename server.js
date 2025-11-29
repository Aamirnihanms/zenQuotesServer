import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors()); // allow React to access this API

// Proxy endpoint → React will call this URL
app.get("/api/daily-quote", async (req, res) => {
  try {
    const response = await axios.get("https://zenquotes.io/api/today");
    
    // ZenQuotes returns an array → [{ q: "...", a: "..." }]
    const data = response.data;

    res.json({
      text: data[0]?.q || "No quote available",
      author: data[0]?.a || "Unknown"
    });
  } catch (error) {
    console.error("Error fetching ZenQuote:", error.message);
    res.status(500).json({ error: "Failed to fetch quote" });
  }
});

// Start server on PORT 5000
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`ZenQuote proxy running at http://localhost:${PORT}`);
});
