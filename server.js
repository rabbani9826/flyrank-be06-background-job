import "dotenv/config";

import express from "express";
import { serve } from "inngest/express";

import { inngest } from "./inngest/client.js";
import { sayHello } from "./inngest/functions.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Background Job API is running"
    });
});

app.use(
    "/api/inngest",
    serve({
        client: inngest,
        functions: [sayHello]
    })
);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});