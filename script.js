const eventDate = new Date("2026-05-23T19:00:00").getTime();
const timerElement = document.getElementById("timer");

const countdown = setInterval(() => {
  const now = new Date().getTime();
  const diff = eventDate - now;

  if (diff <= 0) {
    timerElement.innerHTML = "¡Hoy es el gran día!";
    clearInterval(countdown);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  timerElement.innerHTML =
    `${days} días ${hours} h ${minutes} m ${seconds} s`;
}, 1000);
