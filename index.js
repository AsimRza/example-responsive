let openBtn = document.querySelector(".menu-btn.open");
let closeBtn = document.querySelector(".menu-btn.close");

let nav = document.querySelector("header nav");

openBtn.addEventListener("click", function () {
  nav.classList.add("active");
});

closeBtn.addEventListener("click", function () {
  nav.classList.remove("active");
});
