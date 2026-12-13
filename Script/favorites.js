//دخلة الويب
let b = document.getElementById("c");
let page = document.getElementById("page");
setTimeout(function () {
  b.classList.add("A");
  page.style.display = "grid";
}, 2000);
// تغير صورة النيف كل 3 ثواني
let nav = document.getElementById("nav");
let images = ["Img/ram2.jpg", "Img/ram1.jpg", "Img/ram3.webp", "Img/ram4.webp"];
let ci = 0;
setInterval(function () {
  ci++;
  if (ci === images.length) {
    ci = 0;
  }
  nav.style.backgroundImage =
    'linear-gradient(to right, rgba(194, 155, 97, 0.18), #12110fa6), url("' +
    images[ci] +
    '")';
}, 2000);

let aa = 0;

if (localStorage.getItem("backgrounddark") === "1") {
  aa = 1;
}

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
let box = document.querySelectorAll("section .img div ");
let body = document.getElementById("body");
let header = document.getElementById("header");
let footer = document.getElementById("footer");
let c = document.getElementById("c");
let Texts = document.querySelectorAll("h2,span,a,div");
let btn = document.querySelectorAll(".img a");
let h2 = document.querySelectorAll(".img h2");
let kk = document.getElementById("kk");

let bck = "linear-gradient(to right, #12110f, #1c1813)";

function applyTheme() {
  if (localStorage.getItem("backgrounddark") === "1") {
    aa = 1;
    body.style.backgroundImage = bck;
    header.style.backgroundColor = "#12110f80";
    footer.style.backgroundImage = bck;
    c.style.backgroundImage = bck;
    kk.src = "Img/heartf.png";
    for (let i = 0; i < Texts.length; i++) {
      Texts[i].style.color = "#b8b0a4";
    }
    for (let i = 0; i < btn.length; i++) {
      btn[i].style.backgroundColor = "#c29b61";
      btn[i].style.color = "#12110f";
    }
    for (let i = 0; i < h2.length; i++) {
      h2[i].style.color = "#f5f0e6";
    }
    for (let i = 0; i < box.length; i++) {
      box[i].style.backgroundColor = "#1e1c18";
      box[i].style.border = "1px solid rgba(196, 164, 107, 0.16)";
    }
  } else {
    aa = 0;
    // body.style.backgroundImage = "";
    // header.style.backgroundImage = "";
    // footer.style.backgroundImage = "";
    // c.style.backgroundImage = "";
    // for (let i = 0; i < Texts.length; i++) {
    //   Texts[i].style.color = "";
    // }
  }
}
applyTheme();
window.addEventListener("pageshow", applyTheme);
