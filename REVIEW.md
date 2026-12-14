# Peer review of KernelPulse – Hardware & CUDA Benchmark Lab

Reviewer Oguzay Yildiz · 273223006

Assigned peer repository [13ahmeteren/webdev1-273223026](https://github.com/13ahmeteren/webdev1-273223026)

Reviewed commit [fbcbab2](https://github.com/13ahmeteren/webdev1-273223026/commit/fbcbab2b873ed91b61e9327be5db0dc12d66bf87)

2026-12-14 · Source and local browser evidence for student triage

| ID | Finding | Severity | Pass | Draft verdict | Evidence and suggested correction |
| --- | --- | --- | --- | --- | --- |
| R1 | Session middleware bypasses the authentication service for the user lookup. | Low | A | Confirmed | The HTTP app verifies the cookie through the service, then imports and calls the user data adapter directly. Move user resolution into the authentication service so HTTP middleware receives a session principal from one boundary. [HTTP imports](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/app.js#L4-L9) · [Session middleware](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/app.js#L60-L74) · [Layering rule](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/AGENTS.md#L15-L29) |
| R2 | The MCP/REST parity test only calls the shared service. | Medium | A | Confirmed | AC-7 requires matching errors from both adapters. The named test calls only `createRun`; it can pass if either adapter changes its error mapping. Assert the same message through the MCP and HTTP entry points in a local fixture. [Specification](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/SPEC.md#L44-L49) · [Test](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/test/traceability.test.js#L121-L126) |
| R3 | AC-8 describes a reservation slot that run records do not represent. | Medium | A | Confirmed | The spec says deletion frees a reserved hardware time slot. Run insertion records user, node, duration and wattage, and the test checks deletion. Align AC-8 with benchmark log deletion, or define the slot lifecycle and test release and reuse. [Specification](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/SPEC.md#L47-L48) · [Run insert](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/data/runs.js#L3-L14) · [Test](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/test/traceability.test.js#L128-L139) |
| R4 | UI status is declared at the page level and again within the views. | Low | A | Confirmed | Chromium found `aria-live="polite"` on the entire content region and three descendant status regions on the benchmark screen. The app replaces list markup inside the outer region on load. Limit live feedback to the dedicated status elements and check announcements with a screen reader. Spoken output was not measured. [Outer region](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/index.html#L22-L26) · [Status regions](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L249-L283) · [List update](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L300-L324) |
| R5 | Candidate authorization issue: any signed-in engineer can delete another engineer's run through HTTP. | High if confirmed | A | False positive | The route supplies the authenticated user ID. The service compares it with the stored owner before deletion, and the route handles `ForbiddenError`. [Route](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/routes/runs.js#L65-L88) · [Ownership check](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/src/services/runs.js#L54-L63) |
| R6 | A pending model or fallback response overwrites manual runtime and wattage edits. | Low | A | Confirmed | In Chromium, manual values of 22 ms and 120 W changed to 14.2 ms and 185 W when the delayed parse response arrived. Both response types did this, and neither saved a run. Provide an explicit Apply suggestion action or preserve fields edited since the request started. [Parse handler](https://github.com/13ahmeteren/webdev1-273223026/blob/fbcbab2b873ed91b61e9327be5db0dc12d66bf87/public/app.js#L372-L402) |

## Precision per pass

Pass A used Codex to trace the pinned source against the published specification and review service boundaries, authorization, MCP, model behavior and accessibility. Five findings have source or browser evidence and one candidate was a false positive. Draft precision over decided rows is 5 / (5 + 1) = 83.3%. Student triage and the independent second agent pass remain pending.

## Local browser evidence

The fixture served the pinned HTML, CSS and JavaScript from a read-only local checkout. A stub supplied a synthetic engineer, one node and an empty run list. Both parser responses were delayed 4.5 seconds and returned 14.2 ms and 185 W. No real model, database or deployed peer service was contacted, and the peer's backend test suite was not run.

| Response type | While pending | When the response arrived | Benchmark writes |
| --- | --- | --- | --- |
| Model suggestion | The parse button was disabled. The two editable fields held 22 ms and 120 W. | Fields changed to 14.2 ms and 185 W. The run list stayed empty. | 0 |
| Fallback rule suggestion | The parse button was disabled. The two editable fields held 22 ms and 120 W. | Fields changed to 14.2 ms and 185 W. The run list stayed empty. | 0 |

To check R6, open the benchmark form with a delayed parser response, enter harmless profiler text, and start extraction. While the loading banner is visible, type both manual values. Check the values after the suggestion banner appears without submitting the benchmark form.

## Confirmed issues no agent found

The student-led manual pass is pending. No manual-only finding has been recorded.

## Replies to the review of my project

The selected peer repository and public issues and pull requests in both repositories were checked on 2026-12-14. The peer's merged testing pull request changed its own project files. No reciprocal review of Campus Workstations was identified in the checked material. Awaiting feedback, student verdicts and any related test-first fixes. [Peer pull request](https://github.com/13ahmeteren/webdev1-273223026/pull/1)
