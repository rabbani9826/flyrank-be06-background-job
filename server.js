const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Background Job API is running"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});