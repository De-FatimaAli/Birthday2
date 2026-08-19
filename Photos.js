// =========================================
// photos.js
// Photo grid popup viewer
// =========================================

const memoryPhotos = document.querySelectorAll(".memory-photo");
const photoPopup = document.getElementById("photoPopup");
const popupImage = document.getElementById("popupImage");
const photosNext = document.getElementById("photosNext");

memoryPhotos.forEach((photo) => {
  photo.addEventListener("click", () => {
    if (!photoPopup || !popupImage) return;

    photoPopup.style.display = "flex";
    popupImage.src = photo.src;
  });

  // If a photo file is missing, show a friendly placeholder instead of a
  // broken image icon (drop your real photos into the images/ folder,
  // named photo1.jpg, photo2.jpg, photo3.jpg, to replace this).
  photo.addEventListener("error", () => {
    photo.src =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>
                    <rect width='100%' height='100%' fill='#ffe1ef'/>
                    <text x='50%' y='50%' font-size='20' fill='#ff4d9d'
                        font-family='Poppins, sans-serif' font-weight='700'
                        text-anchor='middle' dominant-baseline='middle'>📷 Add a photo</text>
                </svg>`
      );
  });
});

if (photoPopup) {
  photoPopup.addEventListener("click", () => {
    photoPopup.style.display = "none";
  });
}

if (photosNext) {
  photosNext.addEventListener("click", () => {
    showScreen(4);
  });
}