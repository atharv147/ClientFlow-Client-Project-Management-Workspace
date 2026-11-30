# ClientFlow - Angular + Express prototype

ClientFlow is a software-engineering mini-project for tracking a freelancer-client project. The Angular frontend sends HTTP requests to a Node.js Express backend. The backend checks business rules and stores the demo state in SQLite.

## Run on your computer

Requires Node.js 22.13 or newer and npm. Extract this ZIP, open a terminal inside the extracted folder, then run:

```bash
npm install
npm run build
npm start
```

Open http://127.0.0.1:3100. The first run creates `data/clientflow.sqlite`; later restarts keep that data. Run `npm test` to run automated tests. Keep the terminal open while presenting. Press Ctrl+C to stop the server.

## Demo flow

1. Click **Enter as owner**, create a project and assign Demo Client.
2. Sign out, click **Enter as client**, open the project and accept its scope.
3. Sign out, return as owner, add a task and submit an HTTPS deliverable link.
4. Switch to client and review that version. A revision must include a comment.
5. Return as owner to record a receipt; this records a number and does not move money.

The same title creates a new deliverable version. The client must approve the latest version, tasks must be done and pending changes resolved to close a project. Accounts and password are synthetic demo credentials; do not use real customer data.

## Files to show faculty

- `frontend/angular.js`: Angular standalone component and templates. Angular is bundled with esbuild using just-in-time compilation.
- `backend/server.js`: Express web server, request routing and SQLite connection.
- `backend/app.js`: API validation, roles and project business rules.
- `backend/app.test.js`, `backend/http.test.js`: automated tests for the rules and Express/SQLite persistence.

The current implementation is a prototype with single-workspace demo accounts, manual receipts, and links rather than file uploads. There is no registration, actual payment processing, team invitation, backup, or production-security hardening. The original SRS proposed MongoDB and more features: update the SRS to reflect this prototype before submission.

## Deployment status

This ZIP runs the actual Express server locally. It has not yet been deployed to a Node.js hosting service, and separate faculty-accessible frontend/backend deployment links and GitHub repositories are not yet ready. The previously shared private site is an older React/Worker version: do not describe it as the Angular/Express build.
