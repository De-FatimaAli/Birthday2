// =========================================
// gift.js
// Gift box open interaction
// =========================================

const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");
const giftNext = document.getElementById("giftNext");

let giftOpened = false;

if (giftBox) {
  giftBox.addEventListener("click", () => {
    if (giftOpened) return;

    giftOpened = true;

    giftBox.classList.add("open");

    setTimeout(() => {
      if (giftMessage) {
        giftMessage.classList.add("show");
      }
    }, 600);
  });
}

if (giftNext) {
  giftNext.addEventListener("click", () => {
    showScreen(5);
  });
}