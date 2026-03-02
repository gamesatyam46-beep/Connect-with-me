// ===== Scroll Reveal Animation =====

const revealElements = document.querySelectorAll(".card, .hero-content, .contact");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

revealElements.forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});


// ===== Form Submit -> WhatsApp Auto Message =====

document.getElementById("contactForm")
.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const whatsappNumber = "917991500823";

  const whatsappMessage =
`Namaste, main Varanasi se hoon.%0AName: ${name}%0AEmail: ${email}%0AMera Project: ${message}`;

  const url = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`;

  window.open(url, "_blank");
});
// ===== Draggable WhatsApp Button =====

const whatsappBtn = document.getElementById("whatsappBtn");

let offsetX, offsetY, isDragging = false;

whatsappBtn.addEventListener("touchstart", (e) => {
  isDragging = true;
  offsetX = e.touches[0].clientX - whatsappBtn.offsetLeft;
  offsetY = e.touches[0].clientY - whatsappBtn.offsetTop;
});

document.addEventListener("touchmove", (e) => {
  if (!isDragging) return;
  whatsappBtn.style.left = e.touches[0].clientX - offsetX + "px";
  whatsappBtn.style.top = e.touches[0].clientY - offsetY + "px";
  whatsappBtn.style.right = "auto";
  whatsappBtn.style.bottom = "auto";
});

document.addEventListener("touchend", () => {
  isDragging = false;
});

// Click -> Open WhatsApp
whatsappBtn.addEventListener("click", () => {

  const sound = document.getElementById("clickSound");
  sound.currentTime = 0;
  sound.play();

  window.open(
    "https://api.whatsapp.com/send?phone=917991500823&text=Namaste%20mujhe%20website%20banwani%20hai",
    "_blank"
  );
});
// ===== Dragon Trail Effect =====

const canvas = document.getElementById("dragonCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

function createParticle(x, y) {
  particles.push({
    x,
    y,
    size: Math.random() * 8 + 4,
    life: 100
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, index) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,255,170,${p.life/100})`;
    ctx.fill();

    p.life -= 2;
    p.size *= 0.95;

    if (p.life <= 0) {
      particles.splice(index, 1);
    }
  });

  requestAnimationFrame(animate);
}

animate();

function handleMove(x, y) {
  for (let i = 0; i < 3; i++) {
    createParticle(x, y);
  }
}

window.addEventListener("mousemove", e => {
  handleMove(e.clientX, e.clientY);
});

window.addEventListener("touchmove", e => {
  const touch = e.touches[0];
  handleMove(touch.clientX, touch.clientY);
});
// ===== Real Dragon Follow Effect =====

const dragon = document.getElementById("dragon");
const parts = dragon.querySelectorAll("circle");

let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let positions = [
  { x: mouse.x, y: mouse.y },
  { x: mouse.x, y: mouse.y },
  { x: mouse.x, y: mouse.y }
];

window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("touchmove", e => {
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY;
});

function animateDragon() {
  positions[0].x += (mouse.x - positions[0].x) * 0.2;
  positions[0].y += (mouse.y - positions[0].y) * 0.2;

  for (let i = 1; i < positions.length; i++) {
    positions[i].x += (positions[i - 1].x - positions[i].x) * 0.2;
    positions[i].y += (positions[i - 1].y - positions[i].y) * 0.2;
  }

  parts.forEach((part, index) => {
    part.setAttribute("cx", positions[index].x);
    part.setAttribute("cy", positions[index].y);
  });

  requestAnimationFrame(animateDragon);
}

animateDragon();