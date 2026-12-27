# CampusFlow — FSKTM Lost & Found

An academic web prototype for a centralized lost and found management system at the Faculty of Computer Science and Information Technology (FSKTM), Universiti Malaya.

CampusFlow was developed as a group project for **WIA2006 — Systems Analysis, Modelling & Design**, Semester 1, 2026/2027 (Group 7, OCC3, CampusFlow Solutions). The project explores how a centralized workflow could improve the reporting, discovery, verification and return of lost campus belongings.

## Features

- Sign in as a fictional student, staff member or administrator; register fictional demo accounts.
- Create, edit and close lost or found item reports.
- Search and filter items by keyword, category, location, status and date.
- Submit ownership evidence for an eligible found item, with optional validated image attachment.
- Review claims, approve or reject them, confirm finder readiness and complete handover.
- Track reports, claim status and simulated in-app notifications.
- Moderate listings and manage categories and locations through the administrator interface.
- Reset the demo to its original fictional records.

## Demo accounts

All accounts below are fictional and intended solely for classroom demonstration.

| Role | Email | Demo password |
| --- | --- | --- |
| Student | student@example.invalid | Demo2026! |
| Staff | staff@example.invalid | Demo2026! |
| Administrator | admin@example.invalid | Demo2026! |

### Suggested walkthrough

1. Sign in as **Student** and browse the found items.
2. Select **Wireless earbuds** and submit fictional ownership evidence.
3. Sign out and sign in as **Administrator** to review the claim.
4. Approve the claim, then switch to **Staff** (the listing owner) to confirm readiness.
5. Return to **Administrator** and complete the handover.
6. Switch back to **Student** to view the status and notification.

## Technology

- HTML5, CSS3 and vanilla JavaScript (ES modules)
- Browser Local Storage for simulated persistence
- Web Crypto API for demo password hashing
- Node.js built-in test runner for model-level functional tests
- Static hosting compatible with GitHub Pages

The logical system design is based on six entities: `USER`, `LOST_REPORT`, `FOUND_REPORT`, `CLAIM`, `CATEGORY` and `LOCATION`.

## Run locally

You need Python 3 (for a local HTTP server) and Node.js 20+ to run the tests. No external runtime dependencies are required.

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in a modern browser. Use an HTTP server rather than opening the HTML file directly.

## Tests

```bash
npm test
```

The 27 automated functional tests cover registration, authentication, report validation, photo validation, search and filtering, claims, review and handover, notifications, moderation, reference management, permissions and profile updates.

## Deployment

On GitHub, this static project can be hosted using GitHub Pages. In repository **Settings → Pages**, select **Deploy from a branch**, choose the default branch and `/ (root)`, then save. GitHub will display the published URL after deployment.

## Project structure

```text
.
├── index.html          # App entry point
├── style.css           # Responsive interface styles
├── app.js              # UI and interaction logic
├── model.js            # Domain model and validation
├── tests/
│   └── model.test.js   # Automated functional tests
├── package.json        # Test command
└── README.md
```

## Team and methodology

CampusFlow Solutions — Group 7, OCC3

The five-person team covered project management, requirements gathering and system analysis, system modelling and database design, UI/UX and use-case design, and documentation and testing.

The team applied an Agile development approach, progressing from problem definition and feasibility analysis to requirements, process and data modelling, prototype implementation and testing.

## Scope and limitations

This is a coursework prototype, not an official Universiti Malaya service or production system. Information is stored only in the current browser; users on different devices do not share a database. Authentication, authorization and notifications are simulated client-side, so they are not production-grade security. Resetting demo data removes local records. No real email or SMS is sent.

Do not enter real personal information, credentials, photos or evidence. All sample accounts and records are fictional.
