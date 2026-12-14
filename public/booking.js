const main = document.querySelector('main[data-screen]');
const navigationStatus = document.querySelector('#navigation-status');

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
    event.metaKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
  const destination = new URL(link.href);
  if (destination.origin !== location.origin ||
    (destination.pathname === location.pathname && destination.search === location.search && destination.hash)) return;
  navigationStatus.textContent = destination.pathname === '/auth/google' ? 'Opening Google sign-in…' : 'Loading page…';
});

for (const form of document.querySelectorAll('form[action="/login"], form[action="/logout"]')) {
  form.addEventListener('submit', (event) => {
    if (event.defaultPrevented) return;
    if (event.submitter) event.submitter.disabled = true;
    navigationStatus.textContent = form.getAttribute('action') === '/login' ? 'Signing in…' : 'Signing out…';
  });
}

window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  navigationStatus.textContent = '';
  for (const button of document.querySelectorAll('form[action="/login"] button, form[action="/logout"] button')) {
    button.disabled = false;
  }
});

if (main?.dataset.screen) {
  const status = document.querySelector('#status');
  const results = document.querySelector('#results');
  const day = document.querySelector('#day');
  const screen = main.dataset.screen;
  const retry = document.querySelector('#retry');
  const suggestForm = document.querySelector('#suggest');
  const suggestionFeedback = document.querySelector('#suggestion');
  let loadNumber = 0;
  let dateRevision = 0;

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function report(message, error = false, target = status) {
    target.textContent = message;
    target.classList.toggle('error', error);
  }

  async function request(path, method = 'GET', value) {
    const response = await fetch(path, {
      method,
      headers: value ? { 'content-type': 'application/json' } : {},
      body: value ? JSON.stringify(value) : undefined
    }).catch(() => {
      throw new Error('Check your connection and try again.');
    });
    if (response.status === 401) {
      location.assign('/login');
      throw new Error('Your session expired. Sign in again.');
    }
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body?.error || 'The request could not be completed.');
    }
    if (response.status === 204) return;
    return response.json().catch(() => {
      throw new Error('The server returned an unreadable response. Try again.');
    });
  }

  const time = (hour) => String(hour).padStart(2, '0') + ':00';

  function action(text, method, url, value, success) {
    const button = element('button', text);
    button.type = 'button';
    button.addEventListener('click', async () => {
      button.disabled = true;
      report('Saving…');
      try {
        await request(url, method, value);
        status.focus();
        await load(success);
      } catch (error) {
        report(error.message, true);
        button.disabled = false;
      }
    });
    return button;
  }

  function drawSlots(data) {
    for (const workstation of data.workstations) {
      const section = element('section', '');
      section.className = 'panel workstation';
      section.append(element('h2', workstation.label));
      const list = element('ul', '');
      list.className = 'slots';
      for (const slot of workstation.slots) {
        const label = time(slot.hour);
        const row = element('li', '');
        row.append(element('strong', label));
        if (slot.available) {
          const button = action('Book', 'POST', '/api/bookings',
            { workstationId: workstation.id, date: data.date, hour: slot.hour }, 'Workstation booked.');
          button.setAttribute('aria-label', 'Book ' + workstation.label + ' at ' + label);
          row.append(button);
        } else if (slot.bookingId) {
          const button = action('Cancel', 'DELETE', '/api/bookings/' + slot.bookingId, undefined, 'Booking cancelled.');
          button.setAttribute('aria-label', 'Cancel ' + workstation.label + ' at ' + label);
          row.append(button);
        } else {
          row.append(element('span', slot.booked ? 'Booked' : 'Unavailable'));
        }
        list.append(row);
      }
      section.append(list);
      results.append(section);
    }
    if (!data.workstations.length) return 'No workstations for this date. Choose a weekday or another lab.';
    if (!data.workstations.some((workstation) => workstation.slots.some((slot) => slot.available))) {
      return 'No slots are available. Choose another date or lab.';
    }
    return '';
  }

  function drawBookings(rows) {
    const list = element('ul', '');
    list.className = 'rooms';
    for (const row of rows) {
      const item = element('li', '');
      item.className = 'room';
      item.append(element('h2', row.lab + ' · ' + row.workstation), element('p', row.date + ' at ' + time(row.hour)));
      if (screen === 'mine') {
        const cancel = action('Cancel booking', 'DELETE', '/api/bookings/' + row.id, undefined, 'Booking cancelled.');
        cancel.setAttribute('aria-label', 'Cancel booking for ' + row.workstation + ' on ' + row.date + ' at ' + time(row.hour));
        item.append(cancel);
      } else {
        item.append(element('p', 'Student account ' + row.userId));
      }
      list.append(item);
    }
    if (rows.length) {
      results.append(list);
      return '';
    }
    return screen === 'mine'
      ? 'You have no upcoming bookings. Open Labs to reserve a workstation.'
      : 'There are no bookings for this date. Choose another date to see its bookings.';
  }

  async function load(success = '') {
    const requestNumber = ++loadNumber;
    const selectedDate = day?.value;
    retry.hidden = true;
    report('Loading…');
    results.inert = true;
    results.setAttribute('aria-busy', 'true');
    try {
      const query = '?date=' + encodeURIComponent(selectedDate);
      const url = screen === 'lab' ? main.dataset.endpoint + query
        : screen === 'staff' ? '/api/staff/bookings' + query
          : '/api/bookings/mine';
      const result = await request(url);
      if (requestNumber !== loadNumber) return;
      results.replaceChildren();
      const empty = screen === 'lab' ? drawSlots(result) : drawBookings(result);
      report([success, empty || (screen === 'lab' ? 'Workstations loaded.' : 'Bookings loaded.')].filter(Boolean).join(' '));
    } catch (error) {
      if (requestNumber !== loadNumber) return;
      results.replaceChildren();
      report([success, error.message].filter(Boolean).join(' '), true);
      retry.hidden = false;
    } finally {
      if (requestNumber === loadNumber) {
        results.inert = false;
        results.setAttribute('aria-busy', 'false');
      }
    }
  }

  retry.addEventListener('click', () => {
    status.focus();
    load();
  });
  day?.addEventListener('change', () => {
    dateRevision += 1;
    if (suggestionFeedback) report('', false, suggestionFeedback);
    load();
  });

  suggestForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('button');
    const date = day.value;
    const revision = dateRevision;
    if (!day.reportValidity()) return;
    submit.disabled = true;
    report('Looking for a slot…', false, suggestionFeedback);
    try {
      const result = await request(form.getAttribute('action'), 'POST', { date, preference: form.elements.preference.value });
      if (revision === dateRevision) {
        const message = result.suggestion
          ? 'Suggested slot: ' + result.suggestion.workstation + ' at ' + time(result.suggestion.hour) + '. Select Book to reserve it.'
          : result.message;
        report(message, false, suggestionFeedback);
      }
    } catch {
      if (revision === dateRevision) report('Could not suggest a slot. Select a slot yourself.', true, suggestionFeedback);
    } finally {
      submit.disabled = false;
    }
  });

  document.querySelector('#new-lab')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('button');
    const feedback = form.querySelector('.feedback');
    submit.disabled = true;
    report('Saving lab…', false, feedback);
    try {
      const lab = await request(form.getAttribute('action'), 'POST', Object.fromEntries(new FormData(form)));
      document.querySelector('#lab-id').append(new Option(lab.name, lab.id, false, true));
      form.reset();
      report('Lab added.', false, feedback);
    } catch (error) {
      report(error.message, true, feedback);
    } finally {
      submit.disabled = false;
    }
  });

  document.querySelector('#new-workstation')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('button');
    const feedback = form.querySelector('.feedback');
    submit.disabled = true;
    report('Saving workstation…', false, feedback);
    try {
      await request('/api/staff/labs/' + form.elements.lab.value + '/workstations', 'POST', { label: form.elements.label.value });
      form.elements.label.value = '';
      report('Workstation added.', false, feedback);
    } catch (error) {
      report(error.message, true, feedback);
    } finally {
      submit.disabled = false;
    }
  });

  for (const button of document.querySelectorAll('#suggest button, #new-lab button, #new-workstation button')) {
    button.disabled = false;
  }
  load();
}
