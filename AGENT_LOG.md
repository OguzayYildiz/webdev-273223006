# Agent log

One entry per agent session, newest at the bottom. Be honest: what went wrong is the useful part.

<!-- Copy this block for each session:

## YYYY-MM-DD · <short title>
- Goal:
- Delegated:
- Checkpoints:
- Went wrong:
- Changed by hand:

-->

## 2026-10-27 - Setup and MCP exercise
- Goal: Set up the course workspace and make a small lecture MCP server.
- Delegated: Codex wrote the server and documentation at the student request; Gemini CLI was used for setup checks and tool-selection experiments.
- Checkpoints: Node, Python and Docker checked; MCP self-check passed 12/12; Gemini connected and called find_lecture.
- Went wrong: Default Gemini model returned 503 and gemini-2.5-pro was unavailable for a new user. gemini-3.5-flash-lite worked. One repeated question in the same conversation used ReadFile instead of the MCP tool.
- Changed by hand: Codex edited the code, package script and records. The student should review the implementation before explaining or submitting it.

## 2026-11-24 · Exercise 1 verification
- Goal: Verify the existing MCP submission and reconcile documentation with the course.
- Delegated: Codex ran the self-check and corrected the lecture range in the README.
- Checkpoints: The existing server passed 12/12 directly and 12/12 through the npm CLI. The original Gemini session and experiment are documented above and in the MCP README.
- Went wrong: Windows could not spawn npm.cmd directly. A sandboxed wrapper run timed out on initialization. Running the npm CLI through Node with normal process permissions passed.
- Changed by hand: No protocol code changed during this verification. The earlier entry records who wrote the original implementation.

## 2026-11-24 · Exercise 2 first slice
- Goal: Implement the first Lab Booking slice through sign-in, a protected directory and relational data.
- Delegated: Codex drafted acceptance criteria and implemented the slice. The student approved the Lab Booking topic and implementation plan. The draft still needs the student's own review against the course criteria.
- Checkpoints: A numbered migration ran in a disposable PostgreSQL database. HTTP tests passed 3/3, including direct signed-out requests and a real lab row deletion. The course structure check passed 32/32. The local seed completed.
- Went wrong: The sandbox denied loopback connections. All three tests passed when allowed to connect to their local test server.
- Changed by hand: No student keyboard or browser test was observed in this session.

## 2026-11-24 · Exercise 3 working plan and evidence
- Goal: Complete a workstation booking flow that crosses the browser, course REST API, service and PostgreSQL.
- Delegated: Migration, service, HTTP handlers, browser screens, model fallback, MCP tools and test drafts. The student approved the high-level plan to implement and push labs in order.
- Plan: Apply a migration for workstation and booking relations, including a unique workstation/date/hour constraint. Implement date and ownership rules in a service and cover its conflict path. Map service results to HTTP statuses, then add the browser screens. Add model suggestions with a fake client and use the same service behind the project's three MCP tools.
- Changes made during review: Enforced a unique database rule for simultaneous requests and checked a suggested slot again after the model responded. Used the same ordinary database-backed session for HTTP and MCP. The lesson server still works with no database.
- Checkpoints: The full local suite passed 18/18 and the course MCP check passed 12/12 through the npm CLI. Direct HTTP tests observed 201, 409, 403, 401 and 204. The integration suite applied migrations twice on empty embedded PostgreSQL instances. The Lab 2 CI test, spec and MCP jobs passed. Its coverage job correctly failed on the still-incomplete service coverage.
- What the agent did that I did not ask for: The duplicate-request test runs two API calls together to verify the database boundary. Added a separate regression check for already-started Sofia slots. Kept both tests because the schedule rule and concurrency behavior affect confirmed bookings.
- Changed by hand: Student architecture review and the in-room demonstration remain outstanding.
- Rule check: Temporarily removed the already-started-slot guard in the local copy. The relevant service test failed, and it passed again after the guard was restored. The course Exercise 3 check passed 18/18 with a Windows npm launcher shim outside the repository.

## 2026-11-24 · Exercise 4 local readiness
- Goal: Prepare the runtime image, delivery configuration, coverage gates, provider login and the evidence report.
- Delegated: Codex implemented and tested the application and reviewed the local UI with a browser.
- Checkpoints: Google verified-email linking passed against a fake provider and the original account ID. A local reservation page displayed loading, empty, error and success. Local 380, 768 and 1280 px runs showed no horizontal overflow on that screen.
- Went wrong: The first coverage gate exposed missing branches. Additional tests covered the missing decisions. The 33-test suite passed and the local gate reported 100% service lines, branches and functions, plus 95.03% backend lines. The browser inspection could not return Network timings. The student deferred Render and Neon configuration, so public URL, live timings, real OAuth and rollback remain pending.
- Deployment claims: No public deployment or live test is claimed.

## 2026-11-24 · Exercise 5 initial peer source review
- Goal: Review the assigned peer's published Lab Booking snapshot and preserve source evidence.
- Delegated: Codex inspected the pinned peer source and drafted REVIEW.md. The peer's live app was not contacted. The cloned peer repository was unchanged.
- Checkpoints: Recorded six rows with links to the reviewed commit. The peer and project production lockfile audits both reported zero advisories.
- Pending: Independent second agent pass, the student's manual triage, Ahmet's reciprocal review, and any test-first fixes and deployment verification it requires.
- Changed by hand: The student supplied the assigned peer's repository link. The defence note remains the student's own work.

The GitHub Actions run for `335431a` finished green across test, coverage, spec and MCP. The first production smoke run had seen the temporary PostgreSQL setup socket, which closed before the regular server came up. The subsequent run waited for TCP and confirmed database and session persistence across application container replacement. The overall course checker passed 3/6, with the remaining failures in live/UI verification, reciprocal-review fixes and the student defence notes.

## 2026-11-30 · Exercise 4 interface follow-up
- Goal: Complete browser checks that do not require the public deployment.
- Delegated: Codex improved loading, stale suggestion handling, form feedback and touch targets. It ran the browser walkthrough against a local disposable database and an isolated fake model client.
- Checkpoints: All five screens were verified at 380, 768 and 1280 pixels. The model indicated waiting, produced a labelled suggestion and showed a fallback. Returning to the original date during a pending request did not restore the stale result. The 34-test suite passed with 100% service coverage and 95.05% backend line coverage.
- Pending: Full screenshot evidence, live Network timings and deployment checks, plus the peer's reciprocal feedback for Exercise 5.

## 2026-11-30 · Exercise 4 browser screenshots and deployment preparation
- Goal: Capture the six course UI evidence states and make the initial deployment independent of the later OAuth setup.
- Delegated: Codex captured Chromium screenshots against a disposable local database and delayed test model, added the evidence to docs/UI.md and simplified the Render blueprint inputs.
- Checkpoints: Reservation loading, weekend, invalid date and booking success were observed, followed by the model's pending and fallback messages. The course structure check passed 27/29.
- Pending: Live deployment and remaining cross-screen state and layout evidence.

## 2026-11-30 · Exercise 4 live Render deployment
- Goal: Launch the public service using the selected existing Neon PostgreSQL database.
- Checkpoints: The student granted Render access to the course repository only and submitted the database connection in the Render form. Render deployed 0e40c27. Browser and HTTP checks confirmed the public login page and a 200 health response with the database up. The course check passed 33/34.
- Pending: Actual Google sign-in, the live record persistence and rollback exercise, full UI checklist coverage and live Network timings.

## 2026-12-14 · Exercise 5 review of the assigned peer
- The student supplied 13ahmeteren/webdev1-273223026 as the assigned target. This review supersedes the earlier snapshot of a different repository.
- Codex assessed KernelPulse at fbcbab2 by reading source and specification. Four findings had source evidence, one candidate was a false positive, and one needs an interaction check. No peer code was executed.
- Exercise 5 structural check returned 14/16. The two failures concern test-first commit evidence. Independent review, student triage and reciprocal feedback remain pending.

## 2026-12-14 · Exercise 5 browser follow-up
- Served the assigned peer's pinned frontend with a local synthetic API. In Chromium, both delayed parse responses replaced manual input. The stub recorded two parse requests and zero benchmark writes.
- Confirmed the overlapping live regions in the browser DOM and updated the draft precision to 5/6. GitHub public issues and pull requests supplied no reciprocal feedback about Campus Workstations.

## 2026-12-14 · Exercise 5 independent pass
- A separate Codex session with no earlier review context inspected the pinned KernelPulse source. Its prompt followed the engineer's browser and MCP workflows and asked for observable acceptance gaps, UI behavior and data lifecycle evidence.
- Compared seven candidate groups with Pass A. Verified the new behavior using source reads, a local Chromium fixture, the isolated fallback parser and in-memory SQLite. No peer deployment was contacted.
