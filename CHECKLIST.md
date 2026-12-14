# Lab submission checklist

Oguzay Yildiz · 273223006

## Exercise 1 · MCP server

- [x] Two lecture tools, a start command, a session transcript and a tool-selection experiment are in the repository.
- [x] The course MCP self-check passed 12/12 on 2026-11-24 when started directly and through the npm CLI.
- [x] GitHub Actions reported the MCP job green on 8501fb3.
- [ ] Show the course assistant the implementation and its authorship record. The original log records agent-written protocol code, and the course asks the student to write it.
- [ ] Record a new experiment with complete usage statistics if needed. One earlier session had no retained measurements.

## Exercise 2 · Specification and first slice

- [ ] Confirm the topic registration and student-authored acceptance criteria.
- [x] Verified sign-in, the protected directory and a real database row change in 3/3 HTTP tests. The course structure check passed 32/32.

## Exercise 3 · Full feature

- [x] Booking, cancellation, authorization, duplicate prevention and AC traceability have local test evidence. Feature steps are individually committed. The course check passed 18/18.
- [x] Model fallback and revalidation passed with fake clients. MCP integration passed with an ordinary session in tests and lecture conformance remained 12/12.

## Exercise 4 · Deployment

- [x] Verified the public Render deployment and a 200 response from /health with Neon connected.
- [x] Added Docker, deployment configuration, OAuth linking and readiness notes. The 33-test suite passed locally with 100% service lines and branches and 95.03% backend line coverage.
- [x] Verified the four reservation states and no horizontal overflow on that screen at 380, 768 and 1280 px.
- [x] Linux CI passed the app tests, coverage, MCP and course checks. It built the image and verified session and lab data survived replacement of the app container against a separate PostgreSQL container. [CI evidence](https://github.com/OguzayYildiz/webdev-273223006/actions/runs/45395234183)
- [x] Checked all five screens at 380, 768 and 1280 px in Chromium. Verified form labels, page titles, touch targets and the keyboard booking flow.
- [x] Observed model loading, suggestion and fallback with a fake provider. An HTTP test confirmed that suggesting a slot writes no booking.
- [x] Verified a live Gemini slot suggestion after the Render configuration deploy. The suggested slot remained bookable and My bookings showed no upcoming bookings. See READINESS.md.
- [x] Captured six screenshots for the four reservation states and model waiting and fallback. See docs/UI.md.
- [x] Verified loading, empty, error, success and layout stability across the five screens in Chromium with a disposable fixture. See docs/UI.md.
- [x] Verified live invalid JSON, missing-page and signed-out write responses (400, 404 and 401).
- [x] Verified real Google sign-in on Render on 2026-12-14. The protected labs page stayed signed in after reload.
- [x] Measured the live reservation waterfall with Chrome DevTools and the browser cache disabled. All four application requests returned HTTP 200. See READINESS.md.
- [x] Verified the same test reservation in the application and Neon after a 38.9-second Render redeploy. [Redeploy](https://dashboard.render.com/web/srv-dc6ac1h5efls73b1rlsg/deploys/dep-dcg2tobncjis73embnfg)
- [x] Verified an 11.3-second Render rollback and the same surviving reservation. Restored the current release and the After CI Checks Pass auto-deploy setting. [Rollback](https://dashboard.render.com/web/srv-dc6ac1h5efls73b1rlsg/deploys/dep-dcg2ub4ipgvc739krjog) · [Restored release](https://dashboard.render.com/web/srv-dc6ac1h5efls73b1rlsg/deploys/dep-dcg2ulkipgvc739ksn4g)

## Exercise 5 · Peer review

- [x] Pinned 13ahmeteren/webdev1-273223026 at fbcbab2 and recorded six source-review candidates in REVIEW.md. The Exercise 5 structural check reported 14/16.
- [x] Verified the KernelPulse model and fallback overwrite finding in Chromium with local synthetic responses. Confirmed both cases and zero benchmark writes. Recorded five confirmed findings and one false positive.
- [x] Completed an independent KernelPulse review in a separate session, compared both passes and verified the additional findings against source, Chromium and disposable SQLite. See REVIEW.md.
- [x] Linked the verified project evidence and relevant code in DEFENSE.md for the student's preparation.
- [ ] Complete student triage and the manual review, and receive reciprocal feedback.
- [ ] Record any peer-requested fixes with failing-test and fix commits, then verify CI and redeployment.
- [ ] Write student-authored DEFENSE.md and complete the course assistant walkthrough.
