require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Bonus: custom middleware to log every request.
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Parse JSON request bodies.
app.use(express.json());

// GET / returns the API message to API clients and the HTML page to browsers.
app.get("/", (req, res) => {
  if (req.accepts("html")) {
    return res.sendFile(path.join(__dirname, "public", "index.html"));
  }
  res.send("My Week 2 API!");
});

// POST /user accepts { name, email }.
app.post("/user", (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({
      error: "Missing required data: name and email are required."
    });
  }
  res.json({ message: `Hello, ${name}!` });
});

// GET /user/:id returns a simple profile message.
app.get("/user/:id", (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

// Return a clear 400 for invalid JSON.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON." });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
