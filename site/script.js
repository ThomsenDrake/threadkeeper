// This switches illustrative records only; no network or product actions occur.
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
