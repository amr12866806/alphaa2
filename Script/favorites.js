//دخلة الويب
let b = document.getElementById("c");
let page = document.getElementById("page");
setTimeout(function () {
  b.classList.add("A");
  page.style.display = "grid";
}, 2000);
//تغير صورة النيف كل 3 ثواني
let nav = document.getElementById("nav");
const images = [
  "Img/nev.jpg",
  "Img/nav3.jpg",
  "Img/nav2.jpg"
];
let ci = 0;
setInterval(function () {
  ci++;
  if (ci === images.length) {
    ci = 0;
  }
  nav.style.backgroundImage =
    'linear-gradient(to right, rgba(216, 180, 72, 0.171), #0000009a), url("' +
    images[ci] +
    '")';
}, 2000);

let aa = 0;

if (localStorage.getItem("backgroundImagedark") === "1") {
  aa = 1;
}

window.onscroll = function () {
  if (window.scrollY >= 10) {
    if (aa === 1) {
      header.style.backgroundImage =
        "linear-gradient(to right, rgba(18, 39, 62, 0.69), #00000083)";
    } else {
      header.style.backgroundColor = "#f5f1e888";
    }
  } else if (window.scrollY < 10) {
    header.style.backgroundColor = "";
    header.style.backgroundImage = "";
  }
};
let cards = document.querySelectorAll(".img > div");

for (let i = 0; i < cards.length; i++) {
  let card = cards[i];
  let id = card.dataset.id;
  let heart = card.querySelector(".img3");

  if (localStorage.getItem("favorite" + id) === "yes") {
    card.style.display = "";
    heart.src = "Img/heart1.png";
  } else {
    card.style.display = "none";
  }

  heart.onclick = function () {
    localStorage.removeItem("favorite" + id);
    card.style.display = "none";
  };
}
let body = document.getElementById("body");
let header = document.getElementById("header");
let footer = document.getElementById("footer");
let c = document.getElementById("c");
let cardTexts = document.querySelectorAll(".img h2, .img span, .img a");
let bck = "linear-gradient(to right, rgb(18, 39, 62), #000000)";

function applyTheme() {
  if (localStorage.getItem("backgroundImagedark") === "1") {
    body.style.backgroundImage = bck;
    header.style.backgroundImage = bck;
    footer.style.backgroundImage = bck;
    c.style.backgroundImage = bck;
    for (let i = 0; i < cardTexts.length; i++) {
      cardTexts[i].style.color = "#f5f1e8";
    }
  } else {
    body.style.backgroundImage = "";
    header.style.backgroundImage = "";
    footer.style.backgroundImage = "";
    c.style.backgroundImage = "";
    for (let i = 0; i < cardTexts.length; i++) {
      cardTexts[i].style.color = "";
    }
  }
}

applyTheme();
window.addEventListener("pageshow", hh);
