# ClientFlow: presentation and viva guide

Atharv Ghadge | Software Engineering mini-project | Individual prototype

## 1. Opening: 45 seconds

"My project is ClientFlow, a workspace for a freelancer and client to manage a project together. A common problem is that project requirements, approvals, tasks and payments get scattered across messages. This can create confusion about what was agreed or which version the client approved. ClientFlow puts those records in one project."

"The prototype has two roles: owner and client. The owner defines scope and tracks work. The client accepts the scope and reviews deliverables. The application keeps the decisions and payment records visible in the project."

## 2. Workflow to draw and explain

Owner creates project -> Client accepts scope -> Owner tracks tasks and submits a deliverable -> Client reviews that version -> Owner records receipts -> Project closes after completion.

Changes can be proposed after acceptance. They affect the agreement only when the client accepts them. The same person can switch between the two synthetic demo accounts to show both roles.

## 3. Live demo: 4-5 minutes

1. Open ClientFlow; click Enter as owner. Create a project for Demo Client. Fill title, brief, scope, budget and due date.
2. Sign out. Enter as client, open the project, and click Accept scope. Explain that the agreement is now version 1.
3. Sign out and return as owner. Under Tasks add a task and set it to Done. Under Deliverables submit an HTTPS link with title "Website".
4. Switch to client. Open Deliverables and request a revision with a comment.
5. Switch to owner and submit a second link using the exact same title "Website". Explain that it becomes version 2.
6. Switch to client and approve version 2. Version 1's result does not automatically approve version 2.
7. Optionally show an owner-proposed scope change, client acceptance and owner-recorded payment. Close only after the latest deliverable is approved, tasks are done and pending changes are resolved.

Use invented project and payment values. The app records a receipt; it does not transfer money. If a demo page is already closed, create a new project.

## 4. Architecture in plain language

- Frontend = the screens and buttons. Angular renders the dashboard and forms.
- Backend = the rules behind the screens. It validates requests, checks roles and updates project data.
- Database = persistent storage. Express runs on Node.js and the local demo uses SQLite. It stores the prototype state in one JSON record; this is a simplification, not a normalized production design. The hosted adapter targets Cloudflare D1, if deployment succeeds.
- API = the communication path between frontend and backend. For example, the frontend sends a request to create a project, and the backend checks and saves it.

## 5. Software engineering concepts

- SRS: specifies functional requirements (what the system should do) and non-functional requirements (quality targets).
- Functional requirements: creating projects, accepting scope, tasks, reviewing deliverables and recording receipts.
- Non-functional requirements: security, usability, performance and reliability. Some are targets, not proven results.
- UML: represents actors, system structure and interactions. Use a use-case diagram for roles, and sequence/activity diagrams for a workflow.
- Testing: compare actual behavior against expected behavior. Automated API tests cover authentication, role isolation, approval rules, scope changes, payments and closure.
- Risk management: identify possible issues, assess probability and impact, and plan mitigations.
- EVA: compares planned value, earned value and actual cost. It needs a real baseline and measured progress; do not present sample assumptions as actual results.
- COCOMO II: estimates development effort using estimated software size, scale factors and effort multipliers; an estimate is not measured effort.

## 6. Key code: what it does

In `frontend/angular.js`, `request()` sends HTTP requests; components render the project details and forms. In `backend/app.js`, `api()` reads the request, identifies the signed-in user and executes the requested action. The `scope` action restricts approval to the assigned client. The `version` action creates a new version with Pending status. The `review` action records a decision for a specific version. The `payment` action stores a positive receipt amount in paise. The `close` action checks completed tasks, pending scope changes and latest deliverable approvals. `backend/server.js` connects the API to Node and the local SQLite database.

## 7. Likely questions and honest answers

**Why is this a software engineering project?** It starts with a documented problem and requirements, applies a design, implements a working prototype and tests business rules. Risk and estimation are separate project-management activities.

**What is a functional requirement?** A behavior the system must provide, such as the client accepting a scope.

**What is a non-functional requirement?** A quality constraint or target, such as usability or response time. We should measure it before claiming it is met.

**Why are there two roles?** The owner proposes and delivers work; the assigned client decides whether to accept the scope and review a deliverable. Backend checks enforce those decisions.

**How is version 2 different?** It is a separate record with its own Pending review; approval of version 1 does not approve version 2.

**What is scope creep?** Work expanding beyond the original agreement without a clear decision on cost or deadline. The change proposal records those effects and requires client acceptance.

**How is the balance calculated?** Accepted project amount minus non-voided recorded receipts. If receipts exceed the amount, the project shows client credit.

**Is payment integrated?** No. Receipt tracking is manual; the application does not process or move money.

**Is the proposed SRS fully implemented?** No. Email invitations, team members, file uploads and production-grade security are outside this prototype. The original SRS proposed MongoDB; the local implementation uses SQLite.

**Was this made by a team?** This is an individual submission. AI assistance was used in implementation and preparation; describe your own contribution accurately and explain what you understand.

**Can this serve real clients?** Not yet. It uses demo accounts and needs stronger authentication, security review, reliable backup, normalized data design and deployment testing before real use.

## 8. Before presenting

Run the app and practice the six demo steps once. Keep this guide open. Check that the required repository links, deployment links, report, SRS, diagrams, risk sheet, EVA, COCOMO II, test cases and recording are actually ready before entering them in the form. Do not claim they are complete until verified.
