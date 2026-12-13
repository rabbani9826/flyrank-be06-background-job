import { randomUUID } from "crypto";

// Temporary in-memory report storage
const reports = new Map();

// Create a new report
export function createReport(topic) {
    const id = randomUUID();

    const report = {
        id,
        topic,
        status: "pending",
        result: null,
        error: null,
        createdAt: new Date().toISOString(),
        completedAt: null
    };

    reports.set(id, report);

    return report;
}

// Get report by ID
export function getReport(id) {
    return reports.get(id) || null;
}

// Update report status
export function updateReport(id, updates) {
    const report = reports.get(id);

    if (!report) {
        return null;
    }

    Object.assign(report, updates);

    return report;
}

// Generate report content

export async function generateReport(topic) {
    console.log(`Generating report for: ${topic}`);

    // Simulate a slow operation
    await new Promise((resolve) => setTimeout(resolve, 8000));

    return {
        title: `Report about ${topic}`,
        summary: `This is an automatically generated report about ${topic}.`,
        generatedAt: new Date().toISOString()
    };
}