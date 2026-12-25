const welcome = document.getElementById("welcome");
const content = document.getElementById("content");
const hearts = document.querySelector(".floating-hearts");

document.getElementById("openBtn").addEventListener("click", () => {
  welcome.classList.add("hidden");
  content.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  burstHearts(24);
});

function addHeart() {
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}
setInterval(addHeart, 850);

function burstHearts(count) {
  for (let i = 0; i < count; i++) setTimeout(addHeart, i * 90);
}

document.getElementById("celebrateBtn").addEventListener("click", () => {
  const message = document.getElementById("confettiMessage");
  message.textContent = "✨ May every wish in your heart come true, Shital! ✨";
  burstHearts(45);
  document.getElementById("celebrateBtn").textContent = "Wish sent with love 💗";
});
