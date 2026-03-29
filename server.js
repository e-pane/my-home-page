import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (HTML, CSS, JS)
app.use(express.static("."));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
