import "dotenv/config";

import express from "express";
import { serve } from "inngest/express";

import { inngest } from "./inngest/client.js";

import {
    sayHello,
    generateReportJob
} from "./inngest/functions.js";

import reportRoutes from "./routes/reportRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Background Job API is running"
    });
});

// Register report routes
app.use("/reports", reportRoutes);

// Inngest endpoint
app.use(
    "/api/inngest",
    serve({
        client: inngest,
        functions: [
            sayHello,
            generateReportJob
        ]
    })
);

// Root route
app.get("/", (req, res) => {
    res.json({
        message: "BE-06 Background Job API",
        endpoints: [
            "POST /reports",
            "GET /reports/:id",
            "GET /health"
        ]
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});