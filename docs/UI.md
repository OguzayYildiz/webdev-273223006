# UI checklist

<!-- Exercise 4 hands this in. Tick an item only when you have checked it, and replace
     the "how I checked" line with what you actually did. An unticked box is not a
     failure: it is a gap you then write into READINESS.md. A ticked box you cannot
     demonstrate at the defence is worse than an unticked one. -->

"Modern" is not a style. It is a short list of things a user notices when they are
missing: the screen tells you what is happening, you can get through it with a keyboard,
the text is readable, and nothing jumps around while it loads.

## Layout and typography

- [x] **One spacing scale and one type scale.** Sizes come from a small set of design tokens, not from numbers typed where they were needed.
  - how I checked: Checked the shared type, color and spacing tokens in public/app.css.
- [x] **Responsive at 380, 768 and 1280 pixels wide.** No horizontal scrollbar, no text running under another element.
  - how I checked: Measured all five pages in Chromium at all three viewports. Document scroll width matched available width in all 15 measurements, including a long room name.
- [x] **Nothing jumps while the page loads.** Images and cards reserve their space before their content arrives.
  - how I checked: At 380, 768 and 1280 px in Chromium, measured the heading, first control group, status and results positions before and after the delayed data arrived. All nine comparisons on the three data-loading screens matched. Sign-in and Labs render their content with the document and show pending navigation in a fixed position.

## The four states, on every screen

A screen that only handles "it worked" is a screen that lies to the user on the day it matters.

- [x] **Loading.** Something tells the user the app is working, within about 100 ms.
  - how I checked: A browser observer recorded the sign-in and Labs navigation status updates within 0–1 ms of the triggering event. The other three screens displayed Loading while their delayed requests were pending.
- [x] **Empty.** The screen says what this list is for and what to do next, instead of showing nothing.
  - how I checked: Checked the untouched sign-in form and empty required-field validation, the directory with no labs, a weekend with no workstations, an empty personal booking list and a date with no staff report rows.
- [x] **Error.** A sentence a person can read. Never a raw JSON body, never a stack trace, never just "Error".
  - how I checked: Tried an incorrect password, simulated directory and personal-booking query failures, and cleared the reservation and staff report dates. All five screens displayed readable messages. Retry recovered the personal booking list.
- [x] **Success.** The user can see that what they did took effect, without reloading the page to find out.
  - how I checked: Sign-in opened the lab directory and the directory showed its room link. Booking changed a slot to Cancel. Cancelling from My bookings cleared the list and confirmed cancellation. The staff forms confirmed both additions on the page.

## Keyboard and accessibility

- [x] **The main flow works with the keyboard alone.** Sign in, do the core action, sign out, without touching the mouse.
  - how I checked: Used the browser form keyboard submission and Enter to open a lab, book, cancel from My bookings, and sign out.
- [x] **The focused element is visible.** A `:focus-visible` outline that is not switched off.
  - how I checked: Tab focused a booking button in Chromium with a solid focus outline.
- [x] **Text contrast is at least 4.5:1.** Name the tool you measured with.
  - how I checked: Measured Chromium computed colors with a JavaScript WCAG contrast calculation. Main text on paper was 12.87:1 and white on the accent was 7.59:1.
- [x] **Every input has a label** a screen reader reads, not just placeholder text.
  - how I checked: Checked the label association reported by each visible form control on all five screens.
- [x] **The page has a correct `<title>` and `lang`.**
  - how I checked: Read document.title and the html lang attribute on all five screens. Each title identifies its screen, and all pages declare en.
- [x] **Touch targets are at least 44 pixels.**
  - how I checked: Measured the visible links, buttons, inputs and selects on all five screens at 380, 768 and 1280 px. No measured target was under 44 px in either dimension.

## The model feature

- [x] **It shows that it is thinking.** A model call is slow and a free service may have been asleep; a frozen button is the worst possible answer.
  - how I checked: With a deliberately delayed local test model, Chromium displayed Looking for a slot while the request was pending.
- [x] **It shows when it failed,** and the rest of the screen still works.
  - how I checked: A simulated provider failure displayed the fallback informing the student that manual booking was still available.
- [x] **The user can tell the model's suggestion from a fact.** It is labelled as a suggestion, not presented as data the app knows.
  - how I checked: The browser showed Suggested slot: PC 01 at 09:00 and the Book control remained available. The HTTP test also verified the database was unchanged.

## Decisions

- [x] **Dark mode, or a written decision not to have one.**
  - what I decided and why: One light palette keeps accessibility verification focused on the colors that ship.

## Evidence

<!-- Screenshots of at least the four states of one screen, and of the model feature
     thinking and failing. A link to them is enough; they do not have to be in the repo. -->

## Local walkthrough · 2026-11-24

- How I checked the tokens: `public/app.css` defines the palette, type scale, spacing scale and corner radius once.
- How I checked width on the reservation screen: Chromium viewport overrides 380, 768 and 1280 px gave document widths 365, 753 and 1265 px. Other screens still require a browser pass at those widths.
- How I checked the reservation states: the initial browser shell displayed Loading. A weekend was empty, an invalid date showed a readable error, and booking then cancelling updated the grid.
- How I checked focus: Tab moved to the next booking button, and Chromium reported a solid visible outline. Enter reserved and cancelled the local slot and signed out.
- How I checked text contrast: I read the computed color tokens in Chromium and used a JavaScript WCAG relative-luminance calculation. Ink/paper was 12.87:1, muted/paper 6.96:1, white/accent 7.59:1 and accent/paper 6.83:1.
- How I checked model fallback: the local browser with no Gemini key displayed the fallback message and retained manual slot controls.
- Dark mode decision: the first release uses a single light palette so the accessibility checks apply to one tested color set.
- Live screenshots, Network timings and unverified UI items are tracked in READINESS.md.

## Local walkthrough · 2026-11-30

Tested in Chromium with a disposable PostgreSQL fixture, a test student and a test staff account. The model was a deterministic delayed test client.

- Sign-in displayed a readable error for an incorrect password. After entering valid credentials, submitting the form with Enter opened the directory.
- The directory rendered two real fixture rooms, including one long unbroken name. The heading and room card wrapped inside the viewport.
- Reservation showed a loading status, guidance for a weekend, an error for an empty date, and success after pressing Book. A date change left the previous grid in place while loading but prevented interaction with it. An in-flight suggestion was discarded even when the date changed and then changed back.
- My bookings showed loading, one reservation, and cancellation success with instructions for making another booking.
- Staff showed loading, an empty daily report, and an invalid-date error. Adding a lab and adding a workstation each displayed success beside its own form without replacing the daily report status.
- The site displayed the model's waiting, success and failure messages. Only the manual Book action created a reservation.

## Local walkthrough · 2026-12-14

Used Chromium against an in-memory PostgreSQL fixture with student and staff accounts. The fixture delayed directory responses by 1.4 seconds and booking queries by 1.2 seconds. It returned an empty or failed laboratory directory on demand and made one personal-booking read fail so the browser could exercise Retry. All writes in this walkthrough used the fixture.

| Screen | Loading | Empty | Error | Success |
| --- | --- | --- | --- | --- |
| Sign in | Signing in status | Instructions and required email validation | Incorrect password message | Redirect opened Computer labs |
| Labs | Loading page while navigating from a lab | No labs listed, with next step | Readable error after an injected directory failure | Electronics Lab link appeared |
| Reservation | Loading during delayed availability | Weekend guidance | Choose a valid date | Booking confirmed and slot changed to Cancel |
| My bookings | Loading during delayed list read | No upcoming bookings, with directions to Labs | Readable query error and successful Retry | Cancellation confirmed and row removed |
| Staff | Loading during delayed daily report | No bookings for the date, with guidance | Choose a valid date | Lab and workstation additions confirmed |

At 380, 768 and 1280 px there was no horizontal overflow on the five screens. Across the nine delayed data loads, the measured heading, status, result start and first control group positions were stable wherever those elements existed. For the document navigations, the 0–1 ms reading measures the DOM status update and excludes network and paint time. The separate cache-disabled live measurement is recorded in [the readiness report](../READINESS.md#5-request-waterfall).

### Browser screenshots

These screenshots show the actual local browser in a disposable fixture with a delayed fake model.

| State | Screenshot |
| --- | --- |
| Availability loading | ![Loading status while the availability request is pending](ui-evidence/slot-loading.jpg) |
| Weekend without slots | ![Weekend guidance and no bookable workstation slots](ui-evidence/slot-empty.jpg) |
| Invalid date | ![Readable invalid-date error and Retry control](ui-evidence/slot-error.jpg) |
| Successful reservation | ![Reservation confirmation and updated workstation grid](ui-evidence/slot-success.jpg) |
| Model waiting | ![Looking for a slot status while the model request is pending](ui-evidence/model-waiting.jpg) |
| Model fallback | ![Fallback message while manual booking remains available](ui-evidence/model-fallback.jpg) |
