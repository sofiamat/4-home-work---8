import app from "./app.js";
import galleryItems from "./app.js";

const listApp = document.querySelector(".js-gallery");
const appHtml = app
  .map(
    (appitem) => `<li class="gallery__item">
  <a
    class="gallery__link"
    href="${appitem.original}"
  >
    <img
      class="gallery__image"
      src="${appitem.preview}"
      data-source="${appitem.original}"
      alt="${appitem.description}"
    />
  </a>
</li>`,
  )
  .join("");
if (listApp) {
  listApp.innerHTML = appHtml;
}

const modal = document.querySelector(".lightbox");
const modalImg = document.querySelector(".lightbox__image");

const images = document.querySelector(".js-gallery");
const handleImageClick = (event) => {
  const target = event.target;

  if (target.tagName === "IMG") {
    const originalImg = target.dataset.source;
    modalImg.src = originalImg;
    modal.classList.add("is-open");
  }
};
images.addEventListener("click", handleImageClick);
