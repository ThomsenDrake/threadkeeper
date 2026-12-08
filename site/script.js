const stateButtons = document.querySelectorAll('[data-state][aria-pressed]');
const stateDetail = document.getElementById('state-detail');
const stateDescriptions = {
  linked: 'A-01 / The claim points to a specific passage and its stored source.',
  pending: 'B-04 / The source is available. A person still needs to review the claim.',
  missing: 'E-12 / No readable passage is available. The gap stays on the record.',
};

stateButtons.forEach((button) => {
  button.addEventListener('click', () => {
    stateButtons.forEach((state) => state.setAttribute('aria-pressed', String(state === button)));
    stateDetail.textContent = stateDescriptions[button.dataset.state];
  });
  button.disabled = false;
});

const sourceButtons = document.querySelectorAll('[data-source]');
const linkedDetail = document.getElementById('linked-detail');
const missingDetail = document.getElementById('missing-detail');

sourceButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const showMissing = button.dataset.source === 'missing';
    sourceButtons.forEach((source) => {
      source.setAttribute('aria-pressed', String(source === button));
    });
    linkedDetail.hidden = showMissing;
    missingDetail.hidden = !showMissing;
  });
  button.disabled = false;
});

document.querySelector('.source-instruction').textContent = 'Choose a source to inspect its trace.';

const waitlist = document.getElementById('waitlist-form');
const submit = waitlist.querySelector('button[type=submit]');
const status = document.getElementById('waitlist-status');
waitlist.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = true;
  status.dataset.state = 'pending';
  status.textContent = 'Submitting…';
  try {
    const response = await fetch(waitlist.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams(new FormData(waitlist)),
    });
    const { message } = await response.json();
    if (typeof message !== 'string') throw new Error('Unexpected response');
    status.dataset.state = response.ok ? 'success' : 'error';
    status.textContent = message;
    if (response.ok) waitlist.reset();
  } catch {
    status.dataset.state = 'error';
    status.textContent = 'Could not submit right now. Please try again.';
  } finally {
    submit.disabled = false;
  }
});
