# Build Guide: Tech Fest Registration Site

You are going to build a registration website for a (fictional) college tech fest, step by step, using only **HTML, CSS and JavaScript**. There are no frameworks, no npm and no build step. The goal is not just a working site. You should be able to explain **every line** in an interview.

> **How to use this guide**
> - Do the milestones in order. Each one ends with a **Check yourself** step. Do not move on until it passes.
> - The hint snippets are *small on purpose*. They show a technique once, and you apply it to the other fields yourself.
> - Commit to Git after every milestone (`git commit -m "Milestone 3: responsive layout"`). Interviewers like a clean history, and it lets you undo mistakes.
> - Keep a notebook (or `NOTES.md`) of every question you had and how you answered it. That *is* your interview prep.

**What you start with:** `index.html`, `css/style.css` and `js/app.js` are a skeleton. The page opens and shows its sections, but almost nothing works yet. Every place you need to write code is marked with a TODO comment that names its milestone (`MILESTONE 4 TODO` in HTML/CSS, `TODO (Milestone 4)` in JavaScript).

**Tools you need:** a browser (Chrome, Edge or Firefox), a code editor (VS Code is fine), Git, and a GitHub account.

**Open DevTools from the start:** press `F12` (or `Ctrl+Shift+I`). Keep the **Console** tab open the whole time. A red error there means something is broken, so read it first.

---

## Milestone overview

| # | Milestone | You learn |
|---|-----------|-----------|
| 1 | Set up the project and semantic HTML | Git/GitHub, document structure, semantic tags, `<nav>` |
| 2 | Build the form with HTML5 validation | `<label>`, `<fieldset>`, input types, `required`, `pattern`, `min/max` |
| 3 | Style it and make it responsive | box model, Flexbox, Grid, media queries, focus styles |
| 4 | Render events and team fields with JavaScript | DOM selection, `createElement`, events, `change`/`input` |
| 5 | JavaScript validation and accessible errors | `submit`, `preventDefault`, Constraint Validation API, regex, ARIA |
| 6 | Save registrations to localStorage | `FormData`, objects/arrays, `JSON.stringify/parse`, `try/catch` |
| 7 | Registrations table: search, filter, delete | rendering lists safely, `filter`, event delegation, XSS |
| 8 | CSV export (optional), deploy to GitHub Pages, README | `Blob`, GitHub Pages, writing a README |

After Milestone 8, read **"Where does the data actually go?"**. Interviewers will ask about it.

---

## Milestone 1: Set up the project and semantic HTML

**Goal:** the project is in your own GitHub repo, opens in the browser, and the page has a proper structure with a navigation bar.

**Concepts:** what `<!DOCTYPE html>`, `<head>` and `<body>` are for; `<meta charset>` and `<meta name="viewport">`; semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`); why `<script defer>`.

**What to write**
1. Create a new **public** repository on GitHub, e.g. `fest-registration`. Clone it, copy `index.html`, the `css/` and `js/` folders and `README.md` (the README template, which you fill in during Milestone 8) into it, then commit and push. Keep `GUIDE.md` and `INTERVIEW-PREP.md` for yourself.
2. Open `index.html` by double-clicking it. You should see the heading "Events" and empty form sections. In the Console you should see `app.js loaded — starter skeleton…`.
3. Read `index.html` top to bottom. For each tag, write one sentence in your notes on **why** it is there (for example, "`<main>` marks the main content so screen readers can jump to it").
4. Do the `MILESTONE 1 TODO` in the header: add a `<nav>` with three links to `#events`, `#register` and `#registrations`.

**Hint (new concept: in-page links).** An `href` that starts with `#` jumps to the element with that `id`:
```html
<nav aria-label="Main">
  <ul>
    <li><a href="#events">Events</a></li>
    <!-- two more -->
  </ul>
</nav>
```

**Check yourself**
- Clicking each nav link scrolls to the right section.
- Paste your HTML into the W3C validator (<https://validator.w3.org/#validate_by_input>) and get **no errors**. Warnings about empty sections are OK for now.
- Explain out loud: *Why is the `<script>` tag in the `<head>` with `defer` instead of at the end of `<body>`?* (Answer: `defer` downloads in parallel and runs after the HTML is parsed, so `document.getElementById` can find elements. Both approaches work, but `defer` is the modern one.)

---

## Milestone 2: Build the form with HTML5 validation (layer 1)

**Goal:** every form field exists, with a label and HTML5 validation attributes. With JavaScript still doing nothing, the **browser itself** should refuse to submit an invalid form.

**Concepts:** `<label for>` + `id`; `<fieldset>`/`<legend>` for groups; input `type` (`email`, `tel`, `number`, `checkbox`, `radio`); `required`, `minlength`, `maxlength`, `pattern`, `min`, `max`; `name` (what the value is called when the form is read); `autocomplete`.

**What to write.** Follow the `MILESTONE 2 TODO` comments in `index.html`. Copy the structure of the finished **Full name** field each time:

```html
<div class="field">
  <label for="ID">Label text</label>
  <input id="ID" name="ID" type="..." required ... aria-describedby="ID-error">
  <p id="ID-error" class="error-text"></p>
</div>
```

Fields to add:

Use **exactly these `id`s and `name`s**. Later milestones look them up by these names.

| Field | `id` / `name` | Element | Key attributes |
|---|---|---|---|
| Email | `email` | `input type="email"` | `required`, `autocomplete="email"`, `maxlength="254"` |
| Mobile | `mobile` | `input type="tel"` | `required`, `inputmode="numeric"`, `maxlength="10"`, `pattern="[6-9][0-9]{9}"` |
| College | `college` | `input type="text"` | `required`, `minlength="2"`, `maxlength="120"` |
| Year | `year` | `select` | `required`, first option `value=""` |
| Branch | `branch` | `select` (or text) | `required`, first option `value=""` |
| Event | `event` | `select` | `required`, first option `value=""` (JS adds the rest in Milestone 4) |
| Team section | `team-section` (id only) | `div` with the `hidden` attribute | contains the next two rows |
| Team size | `teamSize` | `input type="number"` | `min="2" max="4" value="2" required disabled` (disabled while hidden; Milestone 4 enables it) |
| Member fields | `member-fields` (id only) | empty `div` | JS fills it in Milestone 4 |
| T-shirt size | name `tshirt`; first radio `id="tshirt-XS"` | 6 × `input type="radio"` | `required` on one; every radio gets `aria-describedby="tshirt-error"`; wrap them in `<fieldset><legend>T-shirt size</legend>`, and inside it add `<p id="tshirt-error" class="error-text"></p>` |
| Consent | `consent` | `input type="checkbox"` | `required`, `aria-describedby="consent-error"`, plus `<p id="consent-error" class="error-text"></p>` |

Every field except the team section gets its own `<p id="<id>-error" class="error-text">` and `aria-describedby="<id>-error"`, just like Full name.

**Hint (new concept: the `pattern` attribute).** `pattern` is a regular expression the **whole** value must match (the browser adds `^…$` for you). `[6-9][0-9]{9}` means "one digit from 6 to 9, then exactly nine more digits", which is a 10-digit Indian mobile number.

**Hint (new concept: radio groups).** Radios with the **same `name`** form one group, so only one can be picked. `required` on any one of them makes the whole group required:
```html
<label><input type="radio" id="tshirt-XS" name="tshirt" value="XS" required aria-describedby="tshirt-error"> XS</label>
<label><input type="radio" name="tshirt" value="S" aria-describedby="tshirt-error"> S</label>
```

**Hint: empty first option.** A `<select required>` counts as "missing" only when the chosen option has `value=""`:
```html
<option value="">Choose year</option>
<option value="1">1st year</option>
```

**Check yourself**
- Click **Register** with everything empty. The browser shows its own bubble ("Please fill in this field").
- Fill in Full name, then type `abc` into Email and submit. The browser complains about Email. Fix it, type `98765` into Mobile and submit. The browser complains about the format. (The browser reports only the **first** invalid field, in page order. That's why you fill the earlier fields first.)
- Click every label. Clicking a label should put focus in (or tick) its input. If it does not, your `for` and `id` don't match.
- Run the W3C validator again: no errors. A common one is **duplicate `id`**.
- Know this for interviews: *this layer is only for user convenience. Anyone can switch it off* (see Milestone 5).

---

## Milestone 3: Style it and make it responsive

**Goal:** the page looks clean on a phone (≈360 px wide) and on a laptop, keyboard focus is clearly visible, and error styles are ready for Milestone 5.

**Concepts:** box model and `box-sizing: border-box`; CSS custom properties (`var(--color-primary)`); Flexbox (one direction) vs Grid (two directions); **mobile-first** media queries; `:focus-visible`; why form controls need `font: inherit`.

**What to write.** Fill in every `MILESTONE 3 TODO` in `css/style.css`:
- `.field`: label above input with a small gap.
- inputs and selects: full width, padding, border, radius, `font: inherit`.
- a clear `:focus-visible` outline.
- `.error-text`, `[aria-invalid="true"]` and `.error-summary` (red text, red border, a boxed summary).
- `.event-grid` + `.event-card` (cards you'll fill in Milestone 4).
- the nav links, and one change inside `@media (min-width: 48rem)`.

**Hint (new concept: responsive grid without media queries).**
```css
.event-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1rem;
}
```
This says "fit as many 15 rem-wide columns as possible, then stretch them equally". On a phone that is 1 column, on a laptop 3–4.

**Hint: don't style radios/checkboxes as full width.**
```css
input:not([type="radio"]):not([type="checkbox"]),
select { width: 100%; }
```

**Check yourself**
- In DevTools, open the **device toolbar** (`Ctrl+Shift+M`) and choose a 360 px-wide phone. Nothing should overflow sideways except the table, which scrolls inside its own box.
- Press `Tab` through the whole page. You can always see where focus is.
- Temporarily add `aria-invalid="true"` to one input in the HTML. It should turn red. Then remove it.
- Explain: *What does mobile-first mean, and why `min-width` media queries?*

---

## Milestone 4: Render events and team fields with JavaScript

**Goal:** the events list and the event dropdown are generated from the `EVENTS` array in `app.js`. Choosing a team event shows the team section, and changing the team size adds or removes member-name inputs.

**Concepts:** `document.getElementById`; `document.createElement`, `textContent`, `append`; arrays of objects; `for...of`; `Array.prototype.find`; `addEventListener('change' | 'input', …)`; the `hidden` property; `disabled` fields being skipped by validation and form reading.

**What to write** (all in `js/app.js`):
1. Add element references at the top: `eventSelect`, `teamSection`, `teamSizeInput`, `memberFields`.
2. `renderEvents()`: one `<li class="event-card">` per event, with a heading, the day, "Solo" or "Team of 2–3", and the blurb.
3. `populateEventSelect()`: one `<option>` per event.
4. `findEvent(id)`: return the matching event.
5. `updateTeamSection()`: find the chosen event. **If no event is chosen, `findEvent('')` returns `undefined`**, so check `ev && ev.maxTeam > 1` before touching `ev.maxTeam`. For a team event: un-hide the section, set `teamSizeInput.disabled = false`, set its `min`/`max` from the event, and **if the current value is outside that range, set `teamSizeInput.value = ev.minTeam`**. Then call `renderMemberFields(Number(teamSizeInput.value))`. Otherwise: hide the section, set `disabled = true`, and clear `memberFields`.
6. `renderMemberFields(teamSize)`: if `teamSize` isn't a whole number between 2 and 4, just clear the container and stop. Someone can type 99 into a number box. Otherwise create **teamSize − 1** labelled text inputs (the person filling the form is member 1). Give each `name="members"`, a unique `id` (`member2`, `member3`…), `required`, `aria-describedby="member2-error"` and its own error `<p id="member2-error">`. Extra credit: copy the values already typed into the old inputs so changing the size doesn't erase names.
7. In `init()`, connect the listeners: `change` on the event select → `updateTeamSection`; `input` on team size → `renderMemberFields(Number(teamSizeInput.value))`.

**Hint (new concept: creating elements safely).**
```js
const li = document.createElement('li');
li.className = 'event-card';
const title = document.createElement('h3');
title.textContent = ev.name;      // textContent, not innerHTML: see Milestone 7
li.append(title);
eventList.append(li);
```

**Hint (new concept: `find`).**
```js
EVENTS.find(ev => ev.id === 'quiz-byte');   // → the Quiz Byte object, or undefined
```

**Hint: hiding fields properly.** A hidden field should also be `disabled`. Disabled fields are **ignored** by validation and by `new FormData(form)`, so a hidden, `required` team size can't block a solo registration, while a visible one can't be left empty. That's why Team size is `required` *and* starts `disabled`.
```js
const ev = findEvent(eventSelect.value);
const isTeam = ev !== undefined && ev.maxTeam > 1;
teamSection.hidden = !isTeam;
teamSizeInput.disabled = !isTeam;
```

**Check yourself**
- Four cards appear under Events. Edit a blurb in `EVENTS`, refresh, and the card changes. This proves the HTML comes from data.
- Choose "Circuit Hunt": the team section appears with team size 2 and 1 member field. Set team size to 3 and you get 2 member fields. Type 9: no fields (out of range). Choose "Code Sprint" and the section disappears. Choose "Choose an event" again: no error in the Console.
- Every generated input has a label (click the label, and the input gets focus).
- Console: no red errors.

---

## Milestone 5: JavaScript validation and accessible errors (layer 2)

**Goal:** when the user submits, *your* code checks every field, shows a clear message under each wrong field and a summary at the top, focuses the first wrong field, and re-checks a field when the user leaves it. Screen readers announce the errors.

**Concepts:** the `submit` event; `event.preventDefault()`; `form.noValidate`; the Constraint Validation API (`field.validity.valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`, `rangeUnderflow`, `rangeOverflow`); regular expressions with `.test()`; `aria-invalid`, `aria-describedby`, `role="alert"`; `focus()`.

**Why two layers?** HTML5 attributes give instant, free checks that work even if JavaScript fails to load. JavaScript gives you **your own wording**, checks HTML can't express (e.g. "team size must match this event"), a summary, and control over focus. In `init()`, set `form.noValidate = true;` so the browser bubbles don't appear on top of yours. The attributes stay in the HTML and you *read* them through `field.validity`.

**What to write**
1. `validateField(field)`: return an error **string** or `''`. Check `field.validity` first, then your own regexes:
   - Name: `/^[A-Za-z][A-Za-z .']{1,59}$/` (starts with a letter, then 1–59 letters, spaces, dots or apostrophes). Trade-off to mention in interviews: it rejects hyphenated names and names in non-Latin scripts. If you add a hyphen, escape it (`[A-Za-z .'\-]`). Inside an HTML `pattern` an unescaped `-` at the end of a class is a syntax error in modern browsers, and the browser silently ignores the whole pattern.
   - Email: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (something @ something . something, with no spaces)
   - Mobile: `/^[6-9]\d{9}$/` (same rule as the HTML `pattern`)
   - Skip fields where `field.disabled` is true.
2. `showFieldError(field, message)`: put the message in the field's error `<p>` and set `aria-invalid="true"` (or `"false"` when the message is empty). For the T-shirt radios, set it on every radio in the group and use the one `tshirt-error` element.
3. `validateForm()`: run `validateField` on every input/select (check the radio group **once**, using the first radio, `tshirt-XS`), collect the problems, fill `#error-summary` with a short heading and a list (one link per problem, `href="#fieldId"`), focus the first invalid field, and return `true`/`false`. When there are no problems, empty the summary (`errorSummary.replaceChildren()`).
4. `handleSubmit`: `event.preventDefault()` is already there. Add `if (!validateForm()) return;`.
5. Live re-check: in `init()`, listen for `focusout` on the form. If the field that lost focus is currently invalid, validate it again so its error disappears as soon as it is fixed.

**Hint (new concept: Constraint Validation API).**
```js
const v = field.validity;
if (v.valueMissing)    return 'Email is required.';
if (v.typeMismatch)    return 'Enter an email like name@example.com.';
if (v.patternMismatch) return 'Enter a 10-digit mobile number starting with 6–9.';
```

**Hint (new concept: regex test).**
```js
const MOBILE_RE = /^[6-9]\d{9}$/;
MOBILE_RE.test('9876543210'); // true
MOBILE_RE.test('5876543210'); // false: starts with 5
MOBILE_RE.test('98765 43210'); // false: contains a space
```
`^` = start, `$` = end. Without them, `'abc9876543210xyz'` would also pass.

**Hint: `trim()` before checking.** `field.validity` looks at the raw value, so `'   '` (three spaces) passes `required` **and** `minlength="2"`. Add one rule for every text field: `if (field.required && field.value.trim() === '') return 'X is required.';`.

**Accessibility notes** (each is a likely interview question):
- `aria-describedby="email-error"` means a screen reader reads the error text together with the field's label.
- `aria-invalid="true"` tells assistive technology the field is wrong. It also gives you a CSS hook.
- `#error-summary` has `role="alert"`, so when content is added to it, screen readers *usually* announce it. It stays in the page (empty, not `hidden`), because many screen readers miss an alert inside a box that was `display: none` a moment earlier.
- Focusing the first invalid field puts keyboard and screen-reader users right where the fix is needed. The field's own error is read out with it, through `aria-describedby`, so the user hears the problem even if moving focus cuts the summary announcement short. (Another common pattern, used by GOV.UK, focuses the summary box instead. Pick one and be able to explain why.)
- Don't use colour alone. The error is also written in words.

**Check yourself**
- Submit an empty form: the summary lists every problem, each field shows its own message, and focus jumps to the first wrong field.
- Fix the email and press Tab: its message disappears.
- Test the mobile regex in the Console with at least these: `9876543210` ✅, `6000000000` ✅, `5876543210` ❌, `987654321` ❌, `98765432100` ❌, `98765-43210` ❌.
- **Prove that client-side validation isn't security.** Try both of these:
  1. In the Console, run `document.getElementById('mobile').removeAttribute('pattern')`. The HTML rule is gone. Your JS regex still catches the error, but only because the user hasn't edited your JS as well. They could, in the **Sources** tab.
  2. Disable JavaScript (DevTools → `Ctrl+Shift+P` → "Disable JavaScript") and reload. Your whole layer 2 is gone.
  The user controls everything that runs in their browser. Write that sentence in your notes. (Re-enable JavaScript afterwards.)

---

## Milestone 6: Save registrations to localStorage

**Goal:** a valid submission is saved, survives a page refresh, and the same email can't register twice for the same event. The form clears and a success message is announced.

**Concepts:** `new FormData(form)`, `.get()` and `.getAll()`; building a plain object; `localStorage.getItem/setItem`; **localStorage stores only strings**, hence `JSON.stringify` / `JSON.parse`; `try/catch`; `Array.prototype.some`; `form.reset()`.

**What to write**
1. `loadRegistrations()`: read `STORAGE_KEY`, `JSON.parse` it inside `try/catch`, and **always** return an array (`[]` if nothing is stored, if it isn't an array, or if parsing fails).
2. `saveRegistrations(list)`: `localStorage.setItem(STORAGE_KEY, JSON.stringify(list))` inside `try/catch`. Return `true` or `false`. It can fail if storage is full or blocked.
3. `readForm()`: build an object such as
   `{ id, fullName, email, mobile, college, year, branch, eventId, teamSize, members, tshirt, consent, createdAt }`.
   Trim strings and **lower-case the email** (so `A@x.com` and `a@x.com` count as the same). Use `d.getAll('members')` for the team names. For solo events use `teamSize: 1, members: []`.
4. `isDuplicate(list, email, eventId)`: `list.some(r => r.email === email && r.eventId === eventId)`.
5. In `handleSubmit`, after validation: read the form, load the list, and if it is a duplicate, show the error on the Email field and stop. Otherwise push, save, `form.reset()`, call `updateTeamSection()` (reset doesn't fire `change`, so your handler doesn't run), and put a message like "Registered Test Student for Quiz Byte." into `#form-status`.
6. The **Clear form** button (`type="reset"`) has the same problem: it clears values but leaves your error messages, `aria-invalid` and the team section. Listen for the form's `reset` event and tidy up. The values are reset only *after* the event fires, so wait one tick:
   ```js
   form.addEventListener('reset', () => setTimeout(() => {
     /* clear every error, empty the summary, then: */ updateTeamSection();
   }));
   ```

**Hint (new concept: JSON round-trip).**
```js
const list = [{ name: 'Test' }];
localStorage.setItem('demo', JSON.stringify(list)); // stored as the text '[{"name":"Test"}]'
JSON.parse(localStorage.getItem('demo'));            // back to a real array
localStorage.getItem('missing');                     // null, and JSON.parse(null) gives null
```

**Hint: a simple unique id.**
```js
const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
```
This is good enough for one browser. A real database would generate the id for you.

**Check yourself**
- Register a test person (use obviously fake data like `Test Student`, `test1@example.com` and a dummy number such as `9000000001`. India has no reserved "fake" range, so never use a number you know belongs to someone). Refresh the page. In DevTools → **Application → Local Storage**, you can see your key and the JSON text.
- Submit the same email + same event again: you get "already registered for this event". The same email for a **different** event is allowed.
- In the Console, run `localStorage.setItem('ccfest.registrations.v1', 'not json')` and refresh. The page must **not** crash, because `loadRegistrations` returns `[]`.
- Explain: *Why do we need `JSON.stringify`? What would `localStorage.setItem('x', [1,2])` store?* (Answer: the string `"1,2"`.)

---

## Milestone 7: Registrations table with search, filter and delete

**Goal:** the table shows saved registrations. A search box filters by name or email, a dropdown filters by event, a count shows "Showing X of Y", and each row has a Delete button.

**Concepts:** re-rendering a list from data; `Array.prototype.filter` and `includes`; `toLowerCase` for case-insensitive search; **XSS** and why `textContent` beats `innerHTML`; `data-*` attributes; **event delegation** with `closest()`; `confirm()`.

**What to write**
1. In `index.html`: replace the empty `.toolbar` with a labelled search input (`id="search"`) and a labelled select (`id="filter-event"`, first option "All events" with `value=""`). Fill the filter options in `populateEventSelect()` too. Add any extra table columns you want.
2. `renderTable()`: load the list, filter it by the search text and the chosen event, clear `tableBody` (`tableBody.replaceChildren()`), create one `<tr>` per registration with a `<td>` per column (**using `textContent`**), and a Delete `<button type="button" data-id="...">`. Update `#registration-count`.
3. `deleteRegistration(id)`: save the list without that id, then re-render.
4. In `init()`: `input` on search → `renderTable`; `change` on filter → `renderTable`; **one** `click` listener on `tableBody` that finds the clicked delete button.
5. Call `renderTable()` after every successful save.

**Hint (new concept: event delegation).** Rows are created and destroyed all the time, so attach one listener to the parent instead of one per button:
```js
tableBody.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-id]');
  if (!btn) return;                    // click was not on a delete button
  if (confirm('Delete this registration?')) deleteRegistration(btn.dataset.id);
});
```

**Hint (new concept: XSS).** Try registering a person named `<img src=x onerror=alert(1)>`. Your name regex will refuse it, but data can reach localStorage other ways (DevTools, an old version of your code). If you build rows with `innerHTML = '<td>' + r.fullName + '</td>'`, that text becomes **real HTML and runs**. `td.textContent = r.fullName` always shows it as plain text. Rule: **never put user data into `innerHTML`.**

**Hint: an accessible delete button.** Give each one a specific name for screen readers:
```js
btn.setAttribute('aria-label', `Delete registration for ${r.fullName}`);
```

**Check yourself**
- Add 3–4 fake registrations across 2 events. Search for part of a name, then part of an email, then filter by event, then both together.
- Delete one: it disappears and stays gone after a refresh.
- In the Console, inject a fake record with a dangerous name and refresh:
  ```js
  const l = JSON.parse(localStorage.getItem('ccfest.registrations.v1')) || [];
  l.push({ id: 'x1', fullName: '<img src=x onerror=alert(1)>', email: 'x@example.com', eventId: 'ui-duel', mobile: '9000000000', teamSize: 1, members: [] });
  localStorage.setItem('ccfest.registrations.v1', JSON.stringify(l));
  ```
  The name must show as **text**, and no alert may pop up.
- Tab to a Delete button and press Enter. It works with the keyboard.

---

## Milestone 8: CSV export (optional), deploy to GitHub Pages, README

**Goal:** an "Export CSV" button downloads the registrations, the site is live at `https://<your-username>.github.io/<repo-name>/`, and the repo has a proper README.

### 8a. CSV export (optional)

**Concepts:** building text line by line; escaping CSV values; `Blob`; `URL.createObjectURL`; triggering a download with a temporary `<a download>`.

**What to write:** add a `<button type="button" id="export-csv">Export CSV</button>` to the toolbar, write `exportCsv()`, and connect it in `init()`.

**Hint (new concept: CSV escaping).** A value that contains a comma, quote or newline must be wrapped in double quotes, with inner quotes doubled:
```js
function csvCell(value) {
  const s = String(value ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
// csvCell('Rao, A')  →  "Rao, A"
// csvCell('He said "hi"')  →  "He said ""hi"""
```
Extra credit: a cell that starts with `=`, `+`, `-`, `@`, a tab or a carriage return can run as a **formula** when opened in Excel ("CSV injection"). Prefixing such cells with `'` is a common defence. Mention it in interviews, because it shows security awareness. Also, Excel on Windows may garble non-English characters unless the file starts with a UTF-8 BOM: `new Blob(['\uFEFF' + csvText], …)`.

**Hint: triggering the download.**
```js
const blob = new Blob([csvText], { type: 'text/csv' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url; a.download = 'registrations.csv';
document.body.append(a); a.click(); a.remove();
setTimeout(() => URL.revokeObjectURL(url), 0); // free the memory after the download has started
```

**Check yourself:** open the downloaded file in Excel or Google Sheets. Every column lines up, including a college name with a comma in it.

### 8b. Deploy to GitHub Pages

1. Make sure `index.html` is at the **root** of the repo (not inside a sub-folder) and that all paths are **relative** (`css/style.css`, not `/css/style.css` or `C:\...`).
2. Commit and push everything to the `main` branch.
3. On GitHub: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, Branch: `main`, folder `/ (root)`, then **Save**.
4. Wait 1–2 minutes and refresh the Pages settings screen. It shows your URL: `https://<your-username>.github.io/<repo-name>/`.
5. Open it on your **phone** too.

**Check yourself**
- The live site works exactly like the local one, and the Console shows no red errors (a 404 for a CSS/JS file means a wrong path or the wrong letter case: GitHub Pages is **case-sensitive**, Windows is not).
- Register on the live site, then open the live site in a **different browser**. The registration is **not** there. You should be able to explain why (next section).

### 8c. README
Fill in `README.md` (the template is in this folder). Replace every `[PLACEHOLDER]`, add a screenshot, and list only what **you** actually built. Remove the CSV line if you skipped it.

---

## Where does the data actually go?

This is the question that separates "I followed a tutorial" from "I understand my project". Practise answering it in under a minute.

**Short answer:** *Nowhere but the user's own browser.* Registrations are saved in that browser's `localStorage`, on that device, for that website's origin. No server ever receives them. The organisers can't see registrations that people make on their own phones.

**Details you should know**
- **Per origin.** localStorage is separated by *origin* = protocol + domain + port. `https://you.github.io` is one origin, so **all** your GitHub Pages projects (`you.github.io/project-a`, `you.github.io/project-b`) share the same localStorage. That's why the key is namespaced: `ccfest.registrations.v1`.
- **Per browser, per device, per profile.** Chrome and Firefox on the same laptop don't share it. Neither do your phone and your laptop.
- **Not permanent.** The user can clear it (clear site data). Private/incognito windows wipe it when closed. Some browsers can evict it under storage pressure, and Safari may delete script-written storage for sites the user hasn't interacted with for about 7 days.
- **Small and string-only.** Typically about 5 MB per origin (it varies by browser). It stores only strings, hence JSON. It's **synchronous**, so big reads and writes block the page.
- **Not private from the user, or from any script on the page.** Anyone can open DevTools and read or edit it. Any JavaScript running on the page (including a malicious third-party script) can read it. Never store passwords or tokens you care about in it.
- **It's fine for this project** because this is a learning demo with fictional data. It is *not* how a real fest would collect registrations.

### Why client-side validation isn't security

Everything in the browser is under the user's control. They can edit the HTML, turn off JavaScript, change values in DevTools, or skip the page entirely and send a request with a tool like `curl` or Postman. Client-side validation exists for **user experience**: fast feedback and fewer mistakes. **Security and data integrity checks must be repeated on the server**, because the server is the only place the user can't change. In this project there is no server, which is why duplicate prevention "works" only inside one browser. A different browser starts with an empty list.

### Next step: how you would add a real backend (design only, don't build it for this project)

```
Browser (this site)  --HTTPS, JSON-->  REST API (e.g. Node/Express, Java/Spring Boot or Python/Flask)  -->  SQL database
```

**API design**

| Method | Path | Purpose | Notes |
|---|---|---|---|
| `GET` | `/api/events` | list events | public |
| `POST` | `/api/registrations` | create a registration | validates **again** on the server; `201 Created` on success, `400` with field errors if invalid, `409 Conflict` if the email is already registered for that event |
| `GET` | `/api/registrations?event=quiz-byte&q=asha` | list/search | **organisers only**, behind a login |
| `DELETE` | `/api/registrations/{id}` | delete | **organisers only** |

Front-end change: in `handleSubmit`, replace `saveRegistrations` with `fetch('/api/registrations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reg) })`, and show the server's errors with the same `showFieldError` function you already wrote.

**Database tables** (PostgreSQL syntax. MySQL differs in a few places, e.g. it uses `REGEXP` instead of `~` and `AUTO_INCREMENT` instead of `SERIAL`):
```sql
CREATE TABLE events (
  id         VARCHAR(30)  PRIMARY KEY,           -- e.g. 'quiz-byte'
  name       VARCHAR(100) NOT NULL,
  event_day  VARCHAR(20)  NOT NULL,
  min_team   SMALLINT     NOT NULL DEFAULT 1 CHECK (min_team >= 1),
  max_team   SMALLINT     NOT NULL DEFAULT 1,
  CONSTRAINT team_range CHECK (max_team >= min_team)
);

CREATE TABLE registrations (
  id           SERIAL       PRIMARY KEY,
  full_name    VARCHAR(60)  NOT NULL,
  email        VARCHAR(254) NOT NULL CHECK (email = lower(email)),  -- forces lower-case, so UNIQUE can't be bypassed with A@x.com
  mobile       CHAR(10)     NOT NULL CHECK (mobile ~ '^[6-9][0-9]{9}$'),
  college      VARCHAR(120) NOT NULL,
  study_year   SMALLINT     NOT NULL CHECK (study_year BETWEEN 1 AND 4),
  branch       VARCHAR(60)  NOT NULL,
  event_id     VARCHAR(30)  NOT NULL REFERENCES events(id),
  team_size    SMALLINT     NOT NULL DEFAULT 1 CHECK (team_size BETWEEN 1 AND 4),
  tshirt_size  VARCHAR(3)   NOT NULL CHECK (tshirt_size IN ('XS','S','M','L','XL','XXL')),
  consent      BOOLEAN      NOT NULL CHECK (consent),
  created_at   TIMESTAMPTZ  NOT NULL DEFAULT CURRENT_TIMESTAMP,  -- TIMESTAMPTZ = with time zone
  CONSTRAINT one_registration_per_event UNIQUE (email, event_id)
);

CREATE TABLE team_members (
  id               SERIAL      PRIMARY KEY,
  registration_id  INTEGER     NOT NULL REFERENCES registrations(id) ON DELETE CASCADE,
  member_name      VARCHAR(60) NOT NULL
);
```

Why it looks like this (be ready to explain):
- **`UNIQUE (email, event_id)`** makes the database itself enforce "no duplicate registration". It works even if two people submit at the same moment, which a check in JavaScript can't guarantee. The `CHECK (email = lower(email))` stops a client from slipping past it with different capitalisation.
- `SERIAL` is the classic PostgreSQL auto-increment. Newer code often writes `INTEGER GENERATED ALWAYS AS IDENTITY`, which means the same thing.
- **`team_members` is a separate table** because one registration has *many* members. That is normalisation (one-to-many, foreign key).
- **`CHECK` constraints** repeat the important validation rules at the lowest level.
- **Parameterised queries** (`INSERT ... VALUES ($1, $2, ...)`), never string concatenation, to prevent **SQL injection**.
- **Also needed in real life:** HTTPS; **CORS** headers if the API is on a different domain from your GitHub Pages site (the browser blocks cross-origin `fetch` responses unless the server allows your origin); a login for organisers (the list and delete endpoints must not be public); rate limiting or a CAPTCHA against spam; and a privacy notice plus a retention period, because names, emails and phone numbers are **personal data** (India's DPDP Act 2023 applies to this kind of data).

---

## Final checklist before you show it to anyone
- [ ] W3C HTML validator: no errors.
- [ ] Console: no red errors on load or while using the site.
- [ ] Works with keyboard only (Tab, Shift+Tab, Enter, Space).
- [ ] Works at 360 px wide.
- [ ] No real personal data anywhere: test data only (`example.com` emails, `9000000001`-style numbers).
- [ ] README filled in, live link works, screenshot added.
- [ ] You can answer every question in `INTERVIEW-PREP.md` **in your own words, without notes**.
