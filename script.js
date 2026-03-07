const btnShareEl = document.querySelector(".share-btn");
const shareMenuEl = document.querySelector(".share-menu");

btnShareEl.addEventListener("click", () => {
  btnShareEl.classList.toggle("active");
  shareMenuEl.classList.toggle("active");
});
