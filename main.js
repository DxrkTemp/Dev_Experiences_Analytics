const express = require("express");
const app = express();

// Parse JSON bodies
app.use(express.json());

// POST /events endpoint (Roblox will send batched events here)
app.post("/events", (req, res) => {
  const events = req.body;
  console.log("Received", events.length, "events");

  // You can save them to a database or file later
  // For now, we just log them
  res.sendStatus(200);
});

// Simple GET / for testing
app.get("/", (req, res) => {
  res.send("Analytics server running");
});

// Listen on the port Railway gives us
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
