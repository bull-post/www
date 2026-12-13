const poster = document.querySelector('#poster');
const inks = document.querySelectorAll('button[data-ink]');
for (const button of inks) {
  button.addEventListener('click', () => {
    poster.dataset.ink = button.dataset.ink;
    for (const ink of inks) ink.setAttribute('aria-pressed', String(ink === button));
  });
}

const planner = document.querySelector('#planner');
planner.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(planner);
  const brief = ['BULL POST — CREATIVE BRIEF', fields.get('project').trim(),
    '', 'Format', fields.get('format'), '', 'Audience and goal', fields.get('goal').trim(), ''].join('\n');
  const url = URL.createObjectURL(new Blob([brief], {type: 'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'bull-post-creative-brief.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  planner.querySelector('output').textContent = 'Your brief is ready to save.';
});
