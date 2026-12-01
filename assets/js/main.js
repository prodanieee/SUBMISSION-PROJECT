
const photos = [
  "assets/photos/daniel 1.PNG",
  "assets/photos/daniel 2.PNG"
];

let currentPhoto = 0;
const image = document.getElementById("profile-photo");

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;

  image.onerror = () => {
    image.onerror = null;
    image.src = "assets/photos/photo-placeholder.svg";
  };

  image.src = photos[currentPhoto];
}

document
  .getElementById("next-photo")
  .addEventListener("click", () => showPhoto(currentPhoto + 1));

document
  .getElementById("previous-photo")
  .addEventListener("click", () => showPhoto(currentPhoto - 1));

image.addEventListener("click", () => showPhoto(currentPhoto + 1));