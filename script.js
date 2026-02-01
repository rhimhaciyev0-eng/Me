const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const container = document.querySelector('.container');
const message = document.getElementById('message');
const gif = document.getElementById('main-gif');

// Make the No button move when hovered
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// Show a message when Yes is clicked
yesBtn.addEventListener('click', () => {
    message.style.display = 'block';
    gif.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmZ0ZzR3cnV6eHBybmZ4cXAzeHh4eHh4eHh4eHh4eHh4eHh4eHh4eHgmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/MDJ9IbM3vUzC0/giphy.gif"; // Happy cat gif
});