const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());

const API_KEY = "test";

app.get("/api/properties", async (req, res) => {
  try {
    const response = await fetch(
      "https://www.microburbs.com.au/report_generator/api/suburb/properties?suburb=Belmont+North",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    const text = await response.text();
    const data = JSON.parse(text.replace(/\bNaN\b/g, "null"));
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running at ${PORT}`);
});
