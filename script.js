// DOM Elements
const textParagraph = document.getElementById('textParagraph');
const changeTextBtn = document.getElementById('changeTextBtn');
const addListItemBtn = document.getElementById('addListItemBtn');
const removeElementBtn = document.getElementById('removeElementBtn');
const reasonsList = document.getElementById('reasonsList');
const yearSpan = document.getElementById('year');

// Set current year in footer
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Messages for the paragraph
const messages = [
  "Progress is slow, but every step counts.",
  "I train not for looks, but for power and resilience.",
  "The gym teaches me patience, focus, and grit.",
  "I don't need motivation — I have discipline."
];

// Reasons to add to the list
const reasons = [
  'I sleep better after training',
  'I eat with intention, not emotion',
  'I set goals and track them weekly',
  'I inspire others by staying consistent',
  'Every drop of sweat is a victory'
];

// Change text on button click
changeTextBtn.addEventListener('click', () => {
  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  textParagraph.textContent = randomMsg;
  textParagraph.style.transition = 'opacity 0.2s ease';
  textParagraph.style.opacity = 0.7;
  setTimeout(() => {
    textParagraph.style.opacity = 1;
  }, 100);
});

// Add a new reason
addListItemBtn.addEventListener('click', () => {
  const newLi = document.createElement('li');
  const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
  newLi.textContent = randomReason;
  reasonsList.appendChild(newLi);
});

// Remove last reason
removeElementBtn.addEventListener('click', () => {
  const items = reasonsList.children;
  if (items.length > 0) {
    const lastItem = items[items.length - 1];
    lastItem.style.opacity = '0';
    lastItem.style.transform = 'translateX(30px)';
    setTimeout(() => {
      reasonsList.removeChild(lastItem);
    }, 300);
  } else {
    textParagraph.textContent = "All reasons are gone... but the fire still burns. 💪";
    textParagraph.style.color = '#ff3e6c';
  }
});