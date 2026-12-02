let body = document.getElementById("body");
let dark = document.getElementById("dark");
let header = document.getElementById("header");
let footer = document.getElementById("footer");

let aa = 0;
let bck = "linear-gradient(to right, rgb(18, 39, 62), #00000098)";

function hh() {
  if (localStorage.getItem("backgroundImagedark") === "1") {
    aa = 1;
    body.style.backgroundImage = bck;
    header.style.backgroundImage = bck;
    footer.style.backgroundImage = bck;
    dark.src = "Img/dark";
  } else {
    aa = 0;
    body.style.backgroundImage = "";
    header.style.backgroundImage = "";
    footer.style.backgroundImage = "";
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
