let body = document.getElementById("body");
let dark = document.getElementById("dark");
let header = document.getElementById("header");
let hoda = document.getElementsByClassName("hoda");
let asmaa2 = document.getElementById("asmaa2");
let footer = document.getElementById("footer");
let Texts = document.querySelectorAll("h2,span,a,div");
let c = document.getElementById("c");
// let logo2 = document.getElementById("logo2");
let box = document.querySelectorAll("section .img div");
let btn = document.querySelectorAll(".img a");
let btn1 = document.querySelectorAll(".rahla div span ,.rahla div a");
let h2 = document.querySelectorAll(".img h2");

let aa = 0;
let bck = "linear-gradient(to right, #12110f, #12110f)";
function hh() {
  if (localStorage.getItem("backgrounddark") === "1") {
    aa = 1;
    body.style.backgroundImage = bck;
    header.style.backgroundImage = bck;
    asmaa2.style.color = "";
    footer.style.color = "";
    footer.style.backgroundImage = bck;
    dark.src = "Img/dark1";
    hoda.src = "Img/logo.png";
    for (let i = 0; i < box.length; i++) {
      box[i].style.borderColor = "#8a8985";
      box[i].style.boxShadow = "0 0 10px #8a8985";
    }
    for (let i = 0; i < Texts.length; i++) {
      Texts[i].style.color = "#b8b0a4";
    }
    for (let i = 0; i < h2.length; i++) {
      h2[i].style.color = "#f5f0e6";
    }
    for (let i = 0; i < btn.length; i++) {
      btn[i].style.backgroundColor = "#c29b61";
      btn[i].style.color = "#12110f";
    }
    for (let i = 0; i < btn1.length; i++) {
      btn1[i].style.backgroundColor = "#c29b61";
      btn1[i].style.color = "#12110f";
    }
  } else {
    aa = 0;
    body.style.backgroundImage = "";
    header.style.backgroundImage = "";
    footer.style.backgroundImage = "";
    footer.style.color = "";
    asmaa2.style.color = "";
    hoda.src = "./Img/logob";
    for (let i = 0; i < Texts.length; i++) {
      Texts[i].style.color = "";
    }
    for (let i = 0; i < h2.length; i++) {
      h2[i].style.color = "";
    }
    dark.src = "Img/dark";
  }
}
function dark00() {
  if (aa === 0) {
    localStorage.setItem("backgrounddark", "1");
  } else {
    localStorage.setItem("backgrounddark", "0");
  }
  hh();
}

dark.onclick = dark00;

// يعمل عند فتح الصفحة وعند الرجوع لها بزر Back
window.addEventListener("pageshow", hh);
