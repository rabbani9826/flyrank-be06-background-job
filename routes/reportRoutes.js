import express from "express";
import {
    createReport,
    getReport
} from "../services/reportService.js";

import { inngest } from "../inngest/client.js";

const router = express.Router();

// Store idempotency keys
const idempotencyStore = new Map();

// POST /reports - Create background report
router.post("/", async(req, res) => {
    try {
        const { topic } = req.body;
        const idempotencyKey = req.headers["idempotency-key"];

        // Validate input
        if (!topic || typeof topic !== "string" || !topic.trim()) {
            return res.status(400).json({
                error: "Topic is required"
            });
        }

        // Validate idempotency key
        if (!idempotencyKey) {
            return res.status(400).json({
                error: "Idempotency-Key header is required"
            });
        }

        // Check for duplicate request
        if (idempotencyStore.has(idempotencyKey)) {
            const existingReportId = idempotencyStore.get(idempotencyKey);
            const existingReport = getReport(existingReportId);

            return res.status(200).json({
                message: "Duplicate request detected",
                reportId: existingReportId,
                status: existingReport && existingReport.status
            });
        }

        // Create report
        const report = createReport(topic.trim());

        // Save idempotency key
        idempotencyStore.set(idempotencyKey, report.id);

        // Trigger background job
        await inngest.send({
            name: "report/requested",
            data: {
                reportId: report.id,
                topic: report.topic
            }
        });

        return res.status(202).json({
            message: "Report accepted for background processing",
            reportId: report.id,
            status: report.status,
            statusUrl: `/reports/${report.id}`
        });

    } catch (error) {
        console.error("Report creation error:", error);

        return res.status(500).json({
            error: "Failed to submit report"
        });
    }
});

// GET /reports/:id
router.get("/:id", (req, res) => {
    const report = getReport(req.params.id);

    if (!report) {
        return res.status(404).json({
            error: "Report not found"
        });
    }

    return res.status(200).json(report);
});

export default router;