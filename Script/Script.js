let b = document.getElementById("c");
setTimeout(function () {
  b.classList.add("A");
}, 3000);

let nav = document.getElementById("nav");
const images = ["Img/nev.jpg", "Img/nav3.jpg", "Img/nav2.jpg"];

let ci = 0;

nav.onclick = function () {
  ci = ci + 1;
  if (ci >= images.length) {
    ci = 0;
  }
  nav.style.backgroundImage =
    'linear-gradient(to right, rgba(216, 180, 72, 0.171), #0000009a), url("' +
    images[ci] +
    '")';
};

const search = document.getElementById("search");
const k = document.querySelectorAll(".img > div");
const vid = document.getElementById("vid");
const vid1 = document.getElementById("vid1");
const section = document.querySelector(".img");

const no = document.createElement("p");
no.textContent = "لا توجد محافظات مطابقة لبحثك.";
no.style.display = "none";
section.appendChild(no);

function normalizeArabic(h) {
  //مشكلة اسوان
  let k;
  k = h.replace(/[أإآ]/g, "ا");
  k = k.replace(/ى/g, "ي");
  k = k.replace(/ة/g, "ه");
  return k;
}

let elasas = "all";

function search1() {
  const query = normalizeArabic(search.value.trim());
  let mch = 0;

  for (let i = 0; i < k.length; i++) {
    const title = normalizeArabic(k[i].querySelector("h2").textContent.trim());
    const img = k[i].querySelector("img[rg]");
    const irg = img.getAttribute("rg");
    let regionMatch = false;
    if (elasas === "all" || irg === elasas) {
      regionMatch = true;
    }
    let searchMatch = false;
    if (query === "" || title.includes(query)) {
      searchMatch = true;
    }
    if (regionMatch && searchMatch) {
      k[i].style.display = "";
      mch++;
    } else {
      k[i].style.display = "none";
    }
  }

  if (query !== "" && mch === 0) {
    //الرسالة اللي انا محضرها
    no.style.display = "block";
  } else {
    no.style.display = "none";
  }
  if (query === "") {
    vid.style.display = "";
    vid1.style.display = "";
  } else {
    vid.style.display = "none";
    vid1.style.display = "none";
  }
}

search.oninput = search1;

let all = document.getElementById("all");
let by = document.getElementById("by");
let sd = document.getElementById("sd");

let mohavza = document.querySelectorAll("img[rg]");

function All1() {
  for (let i = 0; i < mohavza.length; i++) {
    let c1 = mohavza[i].parentElement;
  }
}

function filter(rg) {
  for (let i = 0; i < mohavza.length; i++) {
    let img = mohavza[i];
    let c1 = img.parentElement;
    let irg = img.getAttribute("rg");
    if (irg === rg) {
      c1.style.display = "";
    } else {
      c1.style.display = "none";
    }
  }
}

all.onclick = function () {
  elasas = "all";
  search1();
  vid.style.display = "none";
  vid1.style.display = "none";
  all.style.backgroundColor = "rgb(216, 179, 72)";
  all.style.backgroundImage = "none";
  by.style.backgroundColor = "";
  by.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
  sd.style.backgroundColor = "";
  sd.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
};

by.onclick = function () {
  elasas = "ph";
  search1();
  vid.style.display = "none";
  vid1.style.display = "none";
  by.style.backgroundColor = "rgb(216, 179, 72)";
  by.style.backgroundImage = "none";
  all.style.backgroundColor = "";
  all.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
  sd.style.backgroundColor = "";
  sd.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
};

sd.onclick = function () {
  elasas = "kp";
  search1();
  vid.style.display = "none";
  vid1.style.display = "none";
  sd.style.backgroundColor = "rgb(216, 179, 72)";
  sd.style.backgroundImage = "none";
  by.style.backgroundColor = "";
  by.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
  all.style.backgroundColor = "";
  all.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
};

let cc = document.getElementById("cc");
let a = 0;
(cc,
  (onclick = function () {
    a++;
    if (a === 1) {
      vid1.style.display = "flex";
      vid1.style.justifyContent = "center";
      vid1.style.alignItems = "center";
      cc.style.backgroundColor = "rgb(216, 179, 72)";
    } else {
      vid1.style.display = "none";
      cc.style.backgroundColor = "rgba(216, 180, 72, 0)";
      a = 0;
    }
  }));
