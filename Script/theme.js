let body = document.getElementById("body");
let dark = document.getElementById("dark");
let header = document.getElementById("header");
let asmaa2 = document.getElementById("asmaa2");
let footer = document.getElementById("footer");
let cardTexts = document.querySelectorAll(".img h2, .img span");

let aa = 0;
let bck = "linear-gradient(to right, rgb(18, 39, 62), #000000)";

function hh() {
  if (localStorage.getItem("backgroundImagedark") === "1") {
    aa = 1;
    body.style.backgroundImage = bck;
    header.style.backgroundImage =
      "linear-gradient(to right, rgba(18, 39, 62, 0.69), #00000083)";
    asmaa2.style.color = "#f5f1e8";
    footer.style.color = "#f5f1e8";
    footer.style.backgroundImage = bck;
    dark.src = "Img/dark";
    for (let i = 0; i < cardTexts.length; i++) {
      cardTexts[i].style.color = "#f5f1e8";
    }
  } else {
    aa = 0;
    body.style.backgroundImage = "";
    header.style.backgroundImage = "";
    footer.style.backgroundImage = "";
    footer.style.color = "";
    asmaa2.style.color = "";
    for (let i = 0; i < cardTexts.length; i++) {
      cardTexts[i].style.color = "";
    }
    dark.src = "Img/dark";
  }
}
function dark00() {
  if (aa === 0) {
    localStorage.setItem("backgroundImagedark", "1");
  } else {
    localStorage.setItem("backgroundImagedark", "0");
  }
  hh();
}

dark.onclick = dark00;

// يعمل عند فتح الصفحة وعند الرجوع لها بزر Back
window.addEventListener("pageshow", hh);
