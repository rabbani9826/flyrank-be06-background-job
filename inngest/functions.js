import { inngest } from "./client.js";

// First background function
export const sayHello = inngest.createFunction({
        id: "say-hello",
        triggers: [{ event: "test/hello" }]
    },
    async({ step }) => {

        console.log("Background job started!");

        // Wait for 5 seconds
        await step.sleep("wait-five-seconds", "5s");

        console.log("Background job completed!");

        return {
            message: "Hello from the background!"
        };
    }
);