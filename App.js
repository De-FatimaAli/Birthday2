// =========================================
// app.js
// Screen navigation + loading + background hearts
// =========================================

const screens = document.querySelectorAll(".screen");

function showScreen(index) {
  screens.forEach((screen, i) => {
    screen.classList.toggle("active", i === index);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// -----------------------------------------
// Screen indices:
// 0 = loadingScreen
// 1 = sorryScreen
// 2 = letterScreen
// 3 = photosScreen
// 4 = giftScreen
// 5 = finalScreen
// -----------------------------------------

// Loading screen -> Sorry screen
window.addEventListener("load", () => {
  setTimeout(() => {
    showScreen(1);
  }, 2500);
});

// Sorry screen -> Letter screen (and start typing the letter)
const sorryNext = document.getElementById("sorryNext");

if (sorryNext) {
  sorryNext.addEventListener("click", () => {
    showScreen(2);

    if (typeof startTyping === "function") {
      startTyping();
    }
  });
}

// Restart
const restartBtn = document.getElementById("restartBtn");

if (restartBtn) {
  restartBtn.addEventListener("click", () => {
    location.reload();
  });
}

// -----------------------------------------
// Background floating hearts
// -----------------------------------------

const heartsContainer = document.getElementById("hearts-container");

function spawnBackgroundHeart() {
  if (!heartsContainer) return;

  const heart = document.createElement("div");

  heart.className = "floating-heart";
  heart.textContent = "💗";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 6 + Math.random() * 6 + "s";
  heart.style.fontSize = 14 + Math.random() * 16 + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 13000);
}

setInterval(spawnBackgroundHeart, 900);