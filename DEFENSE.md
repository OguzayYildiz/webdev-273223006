# Defence notes

<!-- Exercise 5 writes this, before the defence, while the project is fresh.
     These are your own answers, in your own words. The question bank is on the course
     site under Resources → The defence. The committee will not ask whether an agent
     wrote the code; everyone in the room knows it did, and the course required it.
     It will ask whether the system is yours. -->

**Status — student answers pending.** Use the evidence at the end to prepare your own answers for the [course defence](https://webdev-course.tu-sofia.workers.dev/en/guides/defense/).

## What it does

<!-- Two sentences, then the demo. Who uses it, and for what. -->

## The three files I will open

<!-- Pick them now, not on the day. One should show a rule being enforced,
     one should show a boundary between layers, one is yours to choose. -->

1. ``, because
2. ``, because
3. ``, because

## Decisions I can defend

<!-- One paragraph each: what I chose, what I rejected, and what would change my mind.
     "The agent chose it" is not an answer. -->

- Stack:
- Where the rules live:
- Authentication and authorization:
- The model, and why that one:
- What the MCP server exposes, and what it deliberately does not:
- The database shape:

## How I know it works

<!-- Evidence, not claims. Which tests prove which acceptance criteria, what the
     coverage numbers are and what they do not tell you, what you checked by hand. -->

## What is wrong with it

<!-- List your gaps before the committee does. Ranked by risk, from READINESS.md. -->

## The thing in this repository I did not write and cannot explain

<!-- Answer this one honestly, in writing, before the defence. Everybody has one.
     Finding it now means you either learn it or say so plainly on the day, and both
     of those go better than being shown it by somebody else. -->

## Evidence to consult while preparing

- Follow a booking from [the HTTP adapter](src/booking-routes.js) through [the booking service](src/services/booking.js) to [the database adapter](src/data/bookings.js). Compare that route with [the MCP tool entry points](mcp-server/project-tools.js).
- Follow [the Google callback](src/services/google.js) and [the session service](src/services/auth.js). Use [the HTTP tests](test/bookings.test.js) to locate the cancellation ownership, model suggestion and MCP acceptance cases.
- Follow [the model adapter](src/services/suggestion.js) and [its tests](test/suggestion.test.js). The tests use fake providers. The acceptance check observes that requesting a suggestion creates no booking.
- Use [the Lab 4 readiness report](READINESS.md#1-live-url-and-how-to-verify-it) for the real Google sign-in, redeploy, rollback and booking-persistence evidence. The report also records the [live network measurement](READINESS.md#5-request-waterfall) and [known gaps](READINESS.md#7-known-gaps-ranked-by-risk).
- Bring [the two KernelPulse review passes](REVIEW.md#precision-per-pass) and the [Lab submission checklist](CHECKLIST.md#exercise-5--peer-review). Prepare to explain one confirmed finding using its evidence and why the ownership candidate was ruled out.
