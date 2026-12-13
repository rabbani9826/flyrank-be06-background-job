# BE-06: Background Job Processing

## Project Overview

This project implements an asynchronous background job processing system using Node.js, Express.js, and Inngest.

The application allows users to submit report-generation requests through REST APIs. Instead of processing reports immediately, requests are handled asynchronously using Inngest background functions.

The system also supports report status tracking, failure handling, retries, and idempotency to prevent duplicate report generation.

## Features

- Asynchronous background job processing
- Inngest workflow integration
- REST API using Express.js
- Report creation and status tracking
- Retry and failure handling
- Idempotency key validation
- Duplicate request prevention
- Error handling and logging
- Report result storage

## Technologies Used

- Node.js
- Express.js
- JavaScript (ES Modules)
- Inngest
- Thunder Client
- npm

## Project Structure

```text
BE-06-Background-Job/
│
├── inngest/
│   ├── client.js
│   └── functions.js
│
├── routes/
│   └── reportRoutes.js
│
├── services/
│   └── reportService.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd BE-06-Background-Job
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the Express server

```bash
npm run dev
```

The server runs at:

```text
http://localhost:3000
```

### 5. Start the Inngest development server

Open another terminal and execute:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

Open the Inngest dashboard:

```text
http://localhost:8288
```

## API Endpoints

### 1. Create a Report

**Endpoint:**

```http
POST /reports
```

**Headers:**

```text
Content-Type: application/json
Idempotency-Key: test-001
```

**Request Body:**

```json
{
  "topic": "Artificial Intelligence in Cybersecurity"
}
```

**Expected Response:**

HTTP 202 Accepted

The report is accepted for background processing.

### 2. Get Report Status

**Endpoint:**

```http
GET /reports/:id
```

**Example:**

```http
GET http://localhost:3000/reports/REPORT_ID
```

The endpoint returns the report ID, topic, processing status, result, and error information.

Possible statuses:

- pending
- processing
- completed
- failed

## Background Job Workflow

1. The client sends a report-generation request.
2. Express validates the request.
3. A report record is created.
4. An event named `report/requested` is sent to Inngest.
5. Inngest triggers the background function.
6. The report is generated asynchronously.
7. The report status is updated.
8. The client checks the result using the report ID.

## Retry and Failure Handling

The application includes background job failure handling.

- Failed jobs can be retried according to the configured Inngest retry policy.
- Failed report generation updates the report status.
- Error information is stored for debugging.
- The failure workflow handles the `inngest/function.failed` event.

A simulated report-generation failure was tested to verify the failure-handling workflow.

## Idempotency Testing

Idempotency prevents the same request from generating multiple reports.

The application uses the `Idempotency-Key` HTTP header.

Testing performed:

| Test | Expected Result |
|---|---|
| First request with test-001 | 202 Accepted |
| Repeat test-001 | 200 OK – Duplicate detected |
| New key test-002 | 202 Accepted |
| New key test-003 | 202 Accepted |
| Repeat test-003 | 200 OK – Duplicate detected |

The duplicate request returns the original report ID instead of creating another report.

## Testing Tools

Thunder Client was used to test the REST API endpoints.

Inngest Development Dashboard was used to monitor background job execution, completed runs, failed runs, and failure workflows.

## Learning Outcomes

Through this assignment, I learned:

- How asynchronous background jobs work.
- How to integrate Inngest with Express.js.
- How to implement event-driven workflows.
- How to handle job failures and retries.
- How to implement idempotency.
- How to prevent duplicate requests.
- How to monitor background job execution.

## Conclusion

This project demonstrates an asynchronous report-generation system with background processing, retry and failure handling, status tracking, and idempotency.

It provides practical experience in building reliable backend systems using Node.js, Express.js, and Inngest.

---

**Assignment:** BE-06 – Background Job Processing  
**Track:** Backend AI Engineering  
**Internship:** FlyRank AI Internship