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
- [ ] **Nothing jumps while the page loads.** Images and cards reserve their space before their content arrives.
  - how I checked:

## The four states, on every screen

A screen that only handles "it worked" is a screen that lies to the user on the day it matters.

- [ ] **Loading.** Something tells the user the app is working, within about 100 ms.
  - how I checked:
- [ ] **Empty.** The screen says what this list is for and what to do next, instead of showing nothing.
  - how I checked:
- [ ] **Error.** A sentence a person can read. Never a raw JSON body, never a stack trace, never just "Error".
  - how I checked:
- [ ] **Success.** The user can see that what they did took effect, without reloading the page to find out.
  - how I checked:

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

The stable-layout claim and the loading, empty, error and success claims for every screen remain open. Browser checks covered the states above. The cache-disabled live Network trace remains pending.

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
