import { inngest } from "./client.js";
import {
    generateReport,
    updateReport
} from "../services/reportService.js";

// =====================================
// FUNCTION 1: Test Background Job
// =====================================

export const sayHello = inngest.createFunction({
        id: "say-hello",
        triggers: [{ event: "test/hello" }]
    },
    async({ step }) => {
        console.log("Hello background job started!");

        await step.sleep("wait-five-seconds", "5s");

        console.log("Hello background job completed!");

        return {
            message: "Hello from Inngest!"
        };
    }
);

// =====================================
// FUNCTION 2: Generate Report Job
// =====================================

export const generateReportJob = inngest.createFunction({
        id: "generate-report",
        retries: 3,

        idempotency: "event.data.reportId",

        triggers: [{ event: "report/requested" }],

        onFailure: async({ event, error, step }) => {
            const originalEvent = event.data.event;
            const { reportId, topic } = originalEvent.data;

            await step.run("mark-report-failed", async() => {
                updateReport(reportId, {
                    status: "failed",
                    error: error.message,
                    completedAt: new Date().toISOString()
                });
            });

            console.error("BACKGROUND JOB FAILURE ALERT", {
                reportId,
                topic,
                error: error.message,
                time: new Date().toISOString()
            });
        }
    },

    async({ event, step }) => {
        const { reportId, topic } = event.data;

        console.log(`Starting report job: ${reportId}`);

        await step.run("mark-processing", async() => {
            updateReport(reportId, {
                status: "processing"
            });
        });

        const result = await step.run(
            "generate-report-content",
            async() => {
                return await generateReport(topic);
            }
        );

        await step.run("mark-completed", async() => {
            updateReport(reportId, {
                status: "completed",
                result,
                error: null,
                completedAt: new Date().toISOString()
            });
        });

        console.log(`Report completed: ${reportId}`);

        return {
            reportId,
            status: "completed",
            result
        };
    }
);