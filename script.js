/* Reveal Animation */

const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll',()=>{

reveals.forEach(reveal=>{

const windowHeight = window.innerHeight;

const revealTop =
reveal.getBoundingClientRect().top;

if(revealTop < windowHeight - 100){
  reveal.classList.add('active');
}

});

});

/* Typing Animation */

const text = [
  "Front-End Developer",
  "UI/UX Enthusiast",
  "Creative Coder"
];

let count = 0;
let index = 0;
let currentText = '';
let letter = '';

(function type(){

if(count === text.length){
  count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

document.querySelector('.typing').textContent = letter;

if(letter.length === currentText.length){
  count++;
  index = 0;
}

setTimeout(type,120);

})();

/* Cursor Glow */

const glow = document.querySelector('.cursor-glow');

window.addEventListener('mousemove',(e)=>{

glow.style.left = e.clientX + 'px';
glow.style.top = e.clientY + 'px';

});

/* Scroll Progress */

window.addEventListener('scroll',()=>{

let scroll =
(window.scrollY /
(document.body.scrollHeight-window.innerHeight))*100;

document.querySelector('.progress-bar')
.style.width = scroll + '%';

});

/* Tilt Cards */

const cards = document.querySelectorAll('.tilt-card');

cards.forEach(card=>{

card.addEventListener('mousemove',(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const rotateX = ((y / rect.height)-0.5)*15;
const rotateY = ((x / rect.width)-0.5)*-15;

card.style.transform =
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)`;

});

card.addEventListener('mouseleave',()=>{

card.style.transform =
'perspective(1000px) rotateX(0) rotateY(0)';

});

});

/* Dark Mode */

const toggle = document.getElementById('themeToggle');

toggle.addEventListener('click',()=>{

document.body.classList.toggle('light');

});