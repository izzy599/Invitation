const envelope = document.getElementById('envelope');
const tagline = document.getElementById('tagline');
const apply = document.getElementById('apply');
const applyBtn = document.getElementById('applyBtn');
const loader = document.getElementById('loader');
const status = document.getElementById('status');
const choices = document.getElementById('choices');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const song = document.getElementById('song');
const volumeNote = document.getElementById('volumeNote');
let clicked = false;

envelope.addEventListener('click', () => {
  if (clicked) return;
  clicked = true;

  envelope.classList.add('shaking');
  tagline.classList.add('hidden');

  setTimeout(() => {
    envelope.classList.remove('shaking');
    envelope.classList.add('open');
  }, 700);

  setTimeout(() => {
    apply.classList.add('show');
  }, 3600);
});

applyBtn.addEventListener('click', () => {
  applyBtn.classList.add('gone');
  loader.classList.add('active');

  const steps = [
    'Preparing a very polite request...',
    'Making the case for a free PC...',
    'Adding an extra please...'
  ];

  steps.forEach((text, i) => {
    setTimeout(() => {
      status.textContent = text;
    }, i * 2000);
  });

  setTimeout(() => {
    loader.classList.remove('active');
    status.classList.add('final');
    status.textContent = 'The request: one free PC. Will you kindly say yes, Kayjayohpcs?';
    choices.classList.add('show');
  }, 6000);
});

// The No button runs away
const noLabels = ['No', 'Nice try', 'Too slow', 'Nope', 'Not today', 'Just say yes'];
let dodges = 0;

function dodge(event) {
  if (event) event.preventDefault();

  dodges++;
  noBtn.textContent = noLabels[dodges % noLabels.length];
  noBtn.classList.add('running');

  const maxLeft = window.innerWidth - noBtn.offsetWidth - 20;
  const maxTop = window.innerHeight - noBtn.offsetHeight - 20;
  noBtn.style.left = Math.max(10, Math.random() * maxLeft) + 'px';
  noBtn.style.top = Math.max(10, Math.random() * maxTop) + 'px';
}

noBtn.addEventListener('mouseover', dodge);
noBtn.addEventListener('touchstart', dodge, { passive: false });
noBtn.addEventListener('click', dodge);

// The Yes button
yesBtn.addEventListener('click', () => {
  choices.classList.remove('show');
  noBtn.style.display = 'none';
  status.classList.remove('final');
  status.className = 'thanks';
  status.textContent = 'Thank you, @Kayjayohpcs. You are a legend.';

  volumeNote.textContent = 'Turn your volume up. I recorded a piano piece for you.';
  volumeNote.classList.add('show');

  setTimeout(() => {
    song.play();
  }, 3500);
});