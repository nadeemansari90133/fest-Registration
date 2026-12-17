/* ==========================================================
   Circuit & Code Fest: app.js
   Complete build (Milestones 4–8a):
   - Render events & dynamic team fields
   - Accessible JS validation + error summary
   - Save/load registrations in localStorage
   - Registrations table with search, filter, delete
   - CSV export with formula-injection protection
   ========================================================== */

'use strict';

/* ---------- Constants ---------- */
const STORAGE_KEY = 'ccfest.registrations.v1';

/* ---------- Data ---------- */
const EVENTS = [
  {
    id: 'quiz-byte',
    name: 'Quiz Byte',
    day: 'Day 1',
    minTeam: 1,
    maxTeam: 1,
    blurb: 'A rapid-fire tech quiz covering programming, electronics and general geek trivia.'
  },
  {
    id: 'code-sprint',
    name: 'Code Sprint',
    day: 'Day 1',
    minTeam: 1,
    maxTeam: 1,
    blurb: 'Solve as many coding problems as you can in 90 minutes. Pick any language.'
  },
  {
    id: 'circuit-hunt',
    name: 'Circuit Hunt',
    day: 'Day 2',
    minTeam: 2,
    maxTeam: 3,
    blurb: 'Teams race through clue stations, debugging small circuits to find the next clue.'
  },
  {
    id: 'hack-a-thon',
    name: 'Mini Hackathon',
    day: 'Day 2',
    minTeam: 2,
    maxTeam: 4,
    blurb: 'Build a small working prototype in four hours around a surprise theme.'
  }
];

/* ---------- Element references ---------- */
const form = document.getElementById('registration-form');
const eventList = document.getElementById('event-list');
const eventSelect = document.getElementById('event');
const teamSection = document.getElementById('team-section');
const teamSizeInput = document.getElementById('teamSize');
const memberFields = document.getElementById('member-fields');
const errorSummary = document.getElementById('error-summary');
const formStatus = document.getElementById('form-status');

const searchInput = document.getElementById('search');
const filterEventSelect = document.getElementById('filter-event');
const exportCsvBtn = document.getElementById('export-csv');
const registrationCount = document.getElementById('registration-count');
const tableBody = document.getElementById('registrations-body');

/* ---------- Milestone 4: events list, dropdown, team fields ---------- */

function findEvent(id) {
  return EVENTS.find(ev => ev.id === id);
}

function teamLabel(ev) {
  if (ev.maxTeam <= 1) {
    return 'Solo';
  }
  return 'Team of ' + ev.minTeam + '–' + ev.maxTeam;
}

function renderEvents() {
  eventList.textContent = '';

  for (const ev of EVENTS) {
    const li = document.createElement('li');
    li.className = 'event-card';

    const title = document.createElement('h3');
    title.textContent = ev.name;

    const meta = document.createElement('p');
    meta.textContent = ev.day + ' · ' + teamLabel(ev);

    const blurb = document.createElement('p');
    blurb.textContent = ev.blurb;

    li.append(title, meta, blurb);
    eventList.append(li);
  }
}

function populateEventSelect() {
  for (const ev of EVENTS) {
    const option = document.createElement('option');
    option.value = ev.id;
    option.textContent = ev.name;
    eventSelect.append(option);

    if (filterEventSelect) {
      const filterOption = document.createElement('option');
      filterOption.value = ev.id;
      filterOption.textContent = ev.name;
      filterEventSelect.append(filterOption);
    }
  }
}

function updateTeamSection() {
  const ev = findEvent(eventSelect.value);
  const isTeam = ev !== undefined && ev.maxTeam > 1;

  teamSection.hidden = !isTeam;
  teamSizeInput.disabled = !isTeam;

  if (isTeam) {
    teamSizeInput.min = ev.minTeam;
    teamSizeInput.max = ev.maxTeam;

    const current = Number(teamSizeInput.value);
    if (current < ev.minTeam || current > ev.maxTeam) {
      teamSizeInput.value = ev.minTeam;
    }
    renderMemberFields(Number(teamSizeInput.value));
  } else {
    memberFields.textContent = '';
  }
}

function renderMemberFields(teamSize) {
  const oldValues = Array.from(memberFields.querySelectorAll('input')).map(input => input.value);
  memberFields.textContent = '';

  if (!Number.isInteger(teamSize) || teamSize < 2 || teamSize > 4) {
    return;
  }

  for (let n = 2; n <= teamSize; n++) {
    const wrapper = document.createElement('div');
    wrapper.className = 'field';

    const label = document.createElement('label');
    label.htmlFor = 'member' + n;
    label.textContent = 'Team member ' + n + ' name';

    const input = document.createElement('input');
    input.type = 'text';
    input.id = 'member' + n;
    input.name = 'members';
    input.required = true;
    input.minLength = 2;
    input.maxLength = 60;
    input.autocomplete = 'off';
    input.setAttribute('aria-describedby', 'member' + n + '-error');
    input.value = oldValues[n - 2] || '';

    const error = document.createElement('p');
    error.id = 'member' + n + '-error';
    error.className = 'error-text';

    wrapper.append(label, input, error);
    memberFields.append(wrapper);
  }
}

/* ---------- Milestone 5: JavaScript validation (layer 2) ---------- */

const NAME_RE = /^[A-Za-z][A-Za-z .']{1,59}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

function labelFor(field) {
  const label = form.querySelector('label[for="' + field.id + '"]');
  return label ? label.textContent.trim() : 'This field';
}

function validateField(field) {
  if (field.disabled) {
    return '';
  }

  const v = field.validity;
  const value = field.value.trim();
  const label = labelFor(field);

  if (field.type === 'radio') {
    return v.valueMissing ? 'Choose a T-shirt size.' : '';
  }

  if (field.type === 'checkbox') {
    return v.valueMissing ? 'You must agree before registering.' : '';
  }

  if (field.tagName === 'SELECT') {
    return v.valueMissing ? 'Please choose ' + label.toLowerCase() + '.' : '';
  }

  if (field.id === 'teamSize') {
    if (v.valueMissing || v.badInput) {
      return 'Enter a team size.';
    }
    if (v.rangeUnderflow || v.rangeOverflow) {
      return 'Team size must be between ' + field.min + ' and ' + field.max + ' for this event.';
    }
    if (v.stepMismatch) {
      return 'Team size must be a whole number.';
    }
    return '';
  }

  if (field.required && value === '') {
    return label + ' is required.';
  }

  if (field.id === 'fullName') {
    if (!NAME_RE.test(value)) {
      return 'Use 2–60 letters, spaces, dots or apostrophes, starting with a letter.';
    }
  } else if (field.id === 'email') {
    if (v.typeMismatch || !EMAIL_RE.test(value)) {
      return 'Enter an email like name@example.com.';
    }
  } else if (field.id === 'mobile') {
    if (v.patternMismatch || !MOBILE_RE.test(value)) {
      return 'Enter a 10-digit mobile number starting with 6–9.';
    }
  } else if (field.id === 'college') {
    if (value.length < 2) {
      return 'College name must be at least 2 characters.';
    }
  } else if (field.name === 'members') {
    if (!NAME_RE.test(value)) {
      return label + ': use 2–60 letters, spaces, dots or apostrophes.';
    }
  }

  return '';
}

function showFieldError(field, message) {
  const errorEl = document.getElementById(field.getAttribute('aria-describedby'));
  if (errorEl) {
    errorEl.textContent = message;
  }

  const targets = field.type === 'radio'
    ? form.querySelectorAll('input[name="' + field.name + '"]')
    : [field];
  for (const target of targets) {
    target.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
}

function clearAllErrors() {
  for (const field of form.querySelectorAll('input, select')) {
    showFieldError(field, '');
  }
  errorSummary.replaceChildren();
}

function renderErrorSummary(problems) {
  errorSummary.replaceChildren();
  if (problems.length === 0) {
    return;
  }

  const heading = document.createElement('h3');
  heading.textContent = problems.length === 1
    ? 'Please fix 1 problem:'
    : 'Please fix ' + problems.length + ' problems:';

  const list = document.createElement('ul');
  for (const problem of problems) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + problem.field.id;
    link.textContent = problem.message;
    li.append(link);
    list.append(li);
  }

  errorSummary.append(heading, list);
}

function validateForm() {
  const problems = [];

  for (const field of form.querySelectorAll('input, select')) {
    if (field.type === 'radio' && field.id !== 'tshirt-XS') {
      continue;
    }

    const message = validateField(field);
    showFieldError(field, message);
    if (message) {
      problems.push({ field: field, message: message });
    }
  }

  renderErrorSummary(problems);

  if (problems.length > 0) {
    problems[0].field.focus();
    return false;
  }
  return true;
}

/* ---------- Milestone 6: save registrations to localStorage ---------- */

function loadRegistrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Could not read registrations from localStorage:', err);
    return [];
  }
}

function saveRegistrations(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (err) {
    console.warn('Could not save registrations to localStorage:', err);
    return false;
  }
}

function readForm() {
  const d = new FormData(form);
  const eventId = String(d.get('event') || '');
  const ev = findEvent(eventId);
  const isTeam = ev !== undefined && ev.maxTeam > 1;
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  return {
    id: id,
    fullName: String(d.get('fullName') || '').trim(),
    email: String(d.get('email') || '').trim().toLowerCase(),
    mobile: String(d.get('mobile') || '').trim(),
    college: String(d.get('college') || '').trim(),
    year: String(d.get('year') || ''),
    branch: String(d.get('branch') || ''),
    eventId: eventId,
    teamSize: isTeam ? Number(d.get('teamSize')) : 1,
    members: isTeam ? d.getAll('members').map(m => String(m).trim()) : [],
    tshirt: String(d.get('tshirt') || ''),
    consent: d.get('consent') !== null,
    createdAt: new Date().toISOString()
  };
}

function isDuplicate(list, email, eventId) {
  return list.some(r => r.email === email && r.eventId === eventId);
}

/* ---------- Milestone 7: registrations table, search, filter, delete ---------- */

function renderTable() {
  const all = loadRegistrations();
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const eventFilter = filterEventSelect ? filterEventSelect.value : '';

  const filtered = all.filter(r => {
    const matchesEvent = !eventFilter || r.eventId === eventFilter;
    const matchesQuery =
      !query ||
      String(r.fullName || '').toLowerCase().includes(query) ||
      String(r.email || '').toLowerCase().includes(query);
    return matchesEvent && matchesQuery;
  });

  tableBody.replaceChildren();

  for (const r of filtered) {
    const tr = document.createElement('tr');
    const ev = findEvent(r.eventId);

    const tdName = document.createElement('td');
    tdName.textContent = r.fullName;

    const tdEmail = document.createElement('td');
    tdEmail.textContent = r.email;

    const tdMobile = document.createElement('td');
    tdMobile.textContent = r.mobile;

    const tdEvent = document.createElement('td');
    tdEvent.textContent = ev ? ev.name : r.eventId;

    const tdTeam = document.createElement('td');
    tdTeam.textContent = String(r.teamSize || 1);

    const tdAction = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-danger';
    btn.dataset.id = r.id;
    btn.textContent = 'Delete';
    btn.setAttribute('aria-label', 'Delete registration for ' + r.fullName);
    tdAction.append(btn);

    tr.append(tdName, tdEmail, tdMobile, tdEvent, tdTeam, tdAction);
    tableBody.append(tr);
  }

  registrationCount.textContent = all.length === 0
    ? 'No registrations yet.'
    : 'Showing ' + filtered.length + ' of ' + all.length + ' registration' + (all.length === 1 ? '' : 's');
}

function deleteRegistration(id) {
  const updated = loadRegistrations().filter(r => r.id !== id);
  saveRegistrations(updated);
  renderTable();
}

/* ---------- Milestone 8a: CSV export ---------- */

function csvCell(value) {
  let s = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(s)) {
    s = "'" + s;
  }
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function exportCsv() {
  const list = loadRegistrations();
  const headers = [
    'Name', 'Email', 'Mobile', 'College', 'Year', 'Branch',
    'Event', 'Team size', 'Members', 'T-shirt', 'Created at'
  ];

  const rows = list.map(r => {
    const ev = findEvent(r.eventId);
    return [
      r.fullName,
      r.email,
      r.mobile,
      r.college,
      r.year,
      r.branch,
      ev ? ev.name : r.eventId,
      r.teamSize || 1,
      Array.isArray(r.members) ? r.members.join('; ') : '',
      r.tshirt,
      r.createdAt
    ].map(csvCell).join(',');
  });

  const csvText = [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob(['\uFEFF' + csvText], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'registrations.csv';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

/* ---------- Handlers & Start-up ---------- */

function handleSubmit(event) {
  event.preventDefault();
  formStatus.textContent = '';

  if (!validateForm()) {
    return;
  }

  const reg = readForm();
  const list = loadRegistrations();

  if (isDuplicate(list, reg.email, reg.eventId)) {
    const emailInput = document.getElementById('email');
    const message = 'This email is already registered for this event.';
    showFieldError(emailInput, message);
    renderErrorSummary([{ field: emailInput, message: message }]);
    emailInput.focus();
    return;
  }

  list.push(reg);
  if (!saveRegistrations(list)) {
    formStatus.textContent = 'Could not save registration (browser storage may be full or blocked).';
    return;
  }

  const ev = findEvent(reg.eventId);
  const eventName = ev ? ev.name : reg.eventId;

  form.reset();
  clearAllErrors();
  updateTeamSection();
  renderTable();
  formStatus.textContent = 'Registered ' + reg.fullName + ' for ' + eventName + '.';
}

function handleFocusOut(event) {
  const field = event.target;
  if (!field.matches('input, select')) {
    return;
  }
  if (field.getAttribute('aria-invalid') === 'true') {
    showFieldError(field, validateField(field));
  }
}

function init() {
  renderEvents();
  populateEventSelect();
  updateTeamSection();
  renderTable();

  form.noValidate = true;
  form.addEventListener('submit', handleSubmit);
  form.addEventListener('focusout', handleFocusOut);

  eventSelect.addEventListener('change', updateTeamSection);
  teamSizeInput.addEventListener('input', () => {
    renderMemberFields(Number(teamSizeInput.value));
  });

  form.addEventListener('reset', () => {
    setTimeout(() => {
      clearAllErrors();
      updateTeamSection();
    }, 0);
  });

  if (searchInput) {
    searchInput.addEventListener('input', renderTable);
  }
  if (filterEventSelect) {
    filterEventSelect.addEventListener('change', renderTable);
  }
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', exportCsv);
  }
  tableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-id]');
    if (!btn) {
      return;
    }
    if (confirm('Delete this registration?')) {
      deleteRegistration(btn.dataset.id);
    }
  });
}

init();
console.log('app.js loaded — Complete (Milestones 4–8a)');
