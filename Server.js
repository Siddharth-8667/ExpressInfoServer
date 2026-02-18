const express = require('express');
const app = express();
const PORT = 3000;

// 🔹 Middleware to log all requests
app.use((req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
});

// 🔹 Serve static files from public folder
app.use(express.static("public"));

// 🔹 Routes

// Home route
app.get('/', (req, res) => {
  res.send("Welcome to my Express project!");
});

// About route
app.get('/about', (req, res) => {
  res.send("This is a simple Express.js practice project.");
});

// Contact route
app.get('/contact', (req, res) => {
  res.send("Contact us at: contact@example.com");
});

// API route - return JSON users list
app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Aditi" }
  ];

  res.json(users);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
