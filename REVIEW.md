# Peer review of KernelPulse – Hardware & CUDA Benchmark Lab

Reviewer Oguzay Yildiz · 273223006

Assigned peer repository [13ahmeteren/webdev1-273223026](https://github.com/13ahmeteren/webdev1-273223026)

Reviewed commit [fbcbab2](https://github.com/13ahmeteren/webdev1-273223026/commit/fbcbab2b873ed91b61e9327be5db0dc12d66bf87)

2026-12-14 · Source and local browser evidence for student triage

| ID | Finding | Severity | Pass | Draft verdict | Evidence and suggested correction |
| --- | --- | --- | --- | --- | --- |
| R1 | Session middleware bypasses the authentication service for the user lookup. | Low | A | Confirmed | The HTTP app verifies the cookie through the service, then imports and calls the user data adapter directly. Move user resolution into the authentication service so HTTP middleware receives a session principal from one boundary. [HTTP imports](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/app.js#L4-L9) · [Session middleware](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/app.js#L60-L74) · [Layering rule](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/AGENTS.md#L15-L29) |
| R2 | The MCP/REST parity test only calls the shared service. | Medium | A + B | Confirmed | AC-7 requires matching errors from both adapters. The named test calls only `createRun`; it can pass if either adapter changes its error mapping. Assert the same message through the MCP and HTTP entry points in a local fixture. [Specification](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/SPEC.md#L44-L49) · [Test](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/test/traceability.test.js#L121-L126) |
| R3 | AC-8 describes a reservation slot that run records do not represent. | Medium | A + B | Confirmed | The spec says deletion frees a reserved hardware time slot. Run insertion records user, node, duration and wattage, and the test checks deletion. Align AC-8 with benchmark log deletion, or define the slot lifecycle and test release and reuse. [Specification](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/SPEC.md#L47-L48) · [Run insert](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/data/runs.js#L3-L14) · [Test](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/test/traceability.test.js#L128-L139) |
| R4 | UI status is declared at the page level and again within the views. | Low | A | Confirmed | Chromium found `aria-live="polite"` on the entire content region and three descendant status regions on the benchmark screen. The app replaces list markup inside the outer region on load. Limit live feedback to the dedicated status elements and check announcements with a screen reader. Spoken output was not measured. [Outer region](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/index.html#L22-L26) · [Status regions](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L249-L283) · [List update](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L300-L324) |
| R5 | Candidate authorization issue: any signed-in engineer can delete another engineer's run through HTTP. | High if confirmed | A | False positive | The route supplies the authenticated user ID. The service compares it with the stored owner before deletion, and the route handles `ForbiddenError`. [Route](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/routes/runs.js#L65-L88) · [Ownership check](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/services/runs.js#L54-L63) |
| R6 | A pending parse response overwrites manual edits and can populate a later form. | Medium | A + B | Confirmed | In Chromium, both delayed response types replaced manual values of 22 ms and 120 W with 14.2 ms and 185 W. After navigating away and back, the old response also replaced the new form's 31 ms and 130 W without showing its suggestion banner. Tie results to the form instance, ignore stale responses, and preserve manual edits or require an explicit Apply suggestion action. [Form rendering](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L241-L288) · [Parse handler](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L372-L402) |
| R7 | Use node can open the benchmark form with a different node selected. | Medium | B | Confirmed | In Chromium, selecting Fixture Beta (400 W) opened the form with Fixture Alpha (250 W) selected. The card sends no node identifier. Preserve the chosen node across navigation and prompt for a selection if it is unavailable. [Node cards](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L215-L225) · [Routing](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L70-L85) · [Options](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L348-L357) |
| R8 | A history read failure blocks node selection, and Retry clears the form. | Medium | B | Confirmed | A synthetic history 503 left the hardware picker on its loading option despite a successful node response. Pressing Enter on Retry cleared the profiler text and both metrics, and the focused retry control disappeared. Load the form options and history separately, retain the form on retry, and keep or deliberately restore focus. [Initial option](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L260-L268) · [Combined fetch and retry](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L348-L367) |
| R9 | The parser can fill the peak power field with an average reading. | Medium | B | Confirmed | The UI example gives average power, while the input is labelled peak. With no API key, the isolated parser returned 185 W for a sample that contained 185 W average and 240 W peak. Define the measurement and align the examples, parser prompt, fallback and field label. [Labels](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L249-L272) · [Fallback extraction](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/services/parser.js#L3-L16) · [Model prompt](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/services/parser.js#L49-L58) |
| R10 | The named AC-6, AC-10 and AC-11 tests stop at the service boundary. | Medium | B | Confirmed | These tests call services directly. Their assertions cover parsed numbers and node rows. The specified fallback warning and editable fields, visible watt labels, and node removal after browser reload are outside their scope. Keep service checks and add browser or entry-point tests for the specified behavior. [Criteria](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/SPEC.md#L44-L53) · [AC-6 test](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/test/traceability.test.js#L114-L119) · [AC-10 and AC-11 tests](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/test/traceability.test.js#L147-L175) |
| R11 | Migration replay restores a deleted factory node without its old runs. | Medium | B | Confirmed | In disposable SQLite, deleting a seeded node cascaded to its run. Replaying all migration files brought back one node with the same name and zero historical runs. Track applied migrations and document whether node retirement should retain history. [SQLite migration loop](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/data/db.js#L97-L110) · [Run foreign keys](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/migrations/002_create_runs.sql#L1-L8) · [Seed migration](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/migrations/003_seed_nodes.sql#L1-L11) |

## Precision per pass

Pass A used Codex to trace the pinned source against the specification, service boundaries, authorization, MCP, model behavior and accessibility. Five of six candidates have source or browser evidence. One was a false positive. Draft precision is 5 / 6 = 83.3%.

Pass B used a separate Codex session with no inherited review context. Its prompt asked it to follow one engineer workflow from the signed-in page to profiler metrics and a saved run, then trace equivalent MCP and service paths. It focused on observable acceptance criteria, async and keyboard behavior, data lifecycle and service boundaries. The session used static source only. All seven candidate groups were subsequently substantiated through source comparison or isolated tests. Draft precision is 7 / 7 = 100%. The grouped candidates include overlapping findings and are counted once each in that score.

| Comparison | Findings |
| --- | --- |
| Both passes | R2, R3 and R6. Pass B extended R6 to navigation during a pending parse. |
| Pass A only | R1, R4 and R5 among the scored candidates. Pass B also corroborated R1 as an architecture observation. |
| Pass B only | R7, R8, R9 and R11. R10 records the additional acceptance gaps found alongside B's corroboration of R2. |

Pass B also traced HTTP and MCP delegation to the shared node and run services. This supports reuse of the TDP validation across those adapters. Student triage remains pending.

## Local browser evidence

The fixture served the pinned HTML, CSS and JavaScript from a read-only local checkout. A stub supplied a synthetic engineer, one node and an empty run list. Both parser responses were delayed 4.5 seconds and returned 14.2 ms and 185 W. No real model, database or deployed peer service was contacted, and the peer's backend test suite was not run.

| Response type | While pending | When the response arrived | Benchmark writes |
| --- | --- | --- | --- |
| Model suggestion | The parse button was disabled. The two editable fields held 22 ms and 120 W. | Fields changed to 14.2 ms and 185 W. The run list stayed empty. | 0 |
| Fallback rule suggestion | The parse button was disabled. The two editable fields held 22 ms and 120 W. | Fields changed to 14.2 ms and 185 W. The run list stayed empty. | 0 |

To check R6, open the benchmark form with a delayed parser response, enter harmless profiler text, and start extraction. While the loading banner is visible, type both manual values. Check the values after the suggestion banner appears without submitting the benchmark form.

## Pass B verification

| Check | Observed result |
| --- | --- |
| R6, stale response after navigation | Started a delayed parse, opened Hardware Nodes, returned to Benchmark Runs, and entered 31 ms and 130 W. The old response changed the new form to 14.2 ms and 185 W. Its status region stayed hidden. The mock recorded zero benchmark writes. |
| R7, node selection | Clicked Use node on the second of two synthetic nodes. The browser selected the first menu option. |
| R8, recovery | Returned a 503 once for history while the nodes endpoint returned two nodes. Enter on Retry cleared all three draft fields. The next fetch populated both nodes and focus was no longer on the Retry button. |
| R9, power semantics | Ran the pinned fallback parser with its error-class dependency stubbed and the external client disabled. Input containing both 185 W average and 240 W peak returned 185 W. |
| R11, migration replay | Applied the pinned SQL files in memory, inserted one synthetic run, removed its seed node, and replayed the files. The run count changed from 1 to 0 and stayed 0. The deleted node was reinserted. |

R2, R3 and R10 were verified by comparing the stated behavior with the pinned code and test assertions. The local browser and SQLite checks used synthetic data. The peer deployment and production database were outside the test.

## Confirmed issues no agent found

The student-led manual pass is pending. No manual-only finding has been recorded.

## Replies to the review of my project

The selected peer repository and public issues and pull requests in both repositories were checked on 2026-12-14. The peer's merged testing pull request changed its own project files. No reciprocal review of Campus Workstations was identified in the checked material. Awaiting feedback, student verdicts and any related test-first fixes. [Peer pull request](https://github.com/13ahmeteren/webdev1-273223026/pull/1)
