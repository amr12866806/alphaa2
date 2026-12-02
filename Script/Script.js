let b = document.getElementById("c");
setTimeout(function () {
  b.classList.add("A");
}, 3000);

let nav = document.getElementById("nav");
const images = ["Img/nev.jpg", "Img/nav3.jpg", "Img/nav2.jpg"];

let ci = 0;

setInterval(function () {
  ci++;
  if (ci >= images.length) {
    ci = 0;
  }
  nav.style.backgroundImage =
    'linear-gradient(to right, rgba(216, 180, 72, 0.171), #0000009a), url("' +
    images[ci] +
    '")';
}, 3000);
let cc = document.getElementById("cc");
let a = 0;

cc.onclick = function () {
  a++;
  if (a === 1) {
    vid1.style.display = "flex";
    vid1.style.justifyContent = "center";
    vid1.style.alignItems = "center";
    cc.style.backgroundColor = "rgb(216, 179, 72)";
    behara1.style.display = "none";
    Cairo1.style.display = "none";
    alex1.style.display = "none";
  } else {
    vid1.style.display = "none";
    cc.style.backgroundColor = "rgba(216, 180, 72, 0)";
    a = 0;
  }
};
const logo = document.getElementById("logo");
const logo1 = document.getElementById("logo1");
const logo3 = document.getElementById("logo3");

logo.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
logo1.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
logo3.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

let rahla = document.getElementById("rahla");
let behara = document.getElementById("behara");
let Cairo = document.getElementById("Cairo");
let alex = document.getElementById("alex");
let behara1 = document.getElementById("behara1");
let Cairo1 = document.getElementById("cairo1");
let alex1 = document.getElementById("alex1");

behara.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "rgba(216, 180, 72, 0)";
  a = 0;
  behara1.style.display = "flex";
  Cairo1.style.display = "none";
  alex1.style.display = "none";
};
Cairo.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "rgba(216, 180, 72, 0)";
  a = 0;
  behara1.style.display = "none";
  Cairo1.style.display = "flex";
  alex1.style.display = "none";
};
alex.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "rgba(216, 180, 72, 0)";
  a = 0;
  behara1.style.display = "none";
  Cairo1.style.display = "none";
  alex1.style.display = "flex";
};

let body = document.getElementById("body");
let main = document.getElementById("main");
let dark = document.getElementById("dark");
let white = document.getElementById("white");
let aa = 0;
let bck = "linear-gradient(to right, rgb(18, 39, 62), #000000)";
let wit = "";
if (window.localStorage.getItem("backgroundImagedark") === "1") {
  aa = 1;
  body.style.backgroundImage = bck;
  main.style.color = "white";
  dark.src = "Img/dark1";
}
function dark00() {
  aa++;
  if (aa === 1) {
    body.style.backgroundImage = bck;
    behara1.style.backgroundImage = bck;
    Cairo1.style.backgroundImage = bck;
    vid1.style.backgroundImage = bck;
    alex1.style.backgroundImage = bck;
    dark.src = "Img/dark1";
    window.localStorage.setItem("backgroundImagedark", "1");
    console.log("amr");
    main.style.color = "white";
  } else {
    console.log("amr1");
    dark.src = "Img/dark";
    body.style.backgroundImage = wit;
    behara1.style.backgroundImage = wit;
    Cairo1.style.backgroundImage = wit;
    vid1.style.backgroundImage = wit;
    alex1.style.backgroundImage = wit;
    main.style.color = "";
    window.localStorage.setItem("backgroundImagedark", "0");
    aa = 0;
  }
}

dark.onclick = dark00;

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
  } else {
    vid.style.display = "none";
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
  search1(); //دي بترج الفيد محدش يضيف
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
  sd.style.backgroundColor = "rgb(216, 179, 72)";
  sd.style.backgroundImage = "none";
  by.style.backgroundColor = "";
  by.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
  all.style.backgroundColor = "";
  all.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
};
