const surprises = [
  'You are loved more than you know. ♡',
  'A bad exam day cannot cancel out how amazing you are. 🌷',
  'Your next chapter has good things waiting for you. ✨',
  'Sending you the biggest virtual hug! 🫂',
  'Reminder: you deserve rest, cake, and happiness. 🍰'
];
let previous = -1;
document.getElementById('surpriseButton').addEventListener('click', () => {
  let index;
  do { index = Math.floor(Math.random() * surprises.length); } while (index === previous);
  previous = index;
  const message = document.getElementById('surprise');
  message.textContent = surprises[index];
  message.classList.remove('show');
  void message.offsetWidth;
  message.classList.add('show');
});


// Background music: autoplay when the browser allows it, then start
// after the visitor's first interaction if autoplay is blocked.
const backgroundMusic = document.getElementById('backgroundMusic');
backgroundMusic.volume = 0.35;
const startBackgroundMusic = () => {
  backgroundMusic.play().catch(() => {});
};
startBackgroundMusic();
document.addEventListener('click', startBackgroundMusic, { once: true });
