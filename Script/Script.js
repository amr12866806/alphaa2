let b = document.getElementById("c");
let page = document.getElementById("page");
setTimeout(function () {
  b.classList.add("A");
  page.style.display = "grid";
}, 1000);
let nav = document.getElementById("nav");
const images = [
  "Img/nev.jpg",
  "Img/nav3.jpg",
  "Img/nav2.jpg",
  "Img/aswan-1.jpg",
  "Img/south sinai 2.jpg",
  "Img/luxor-2.jpg",
  "Img/geza.jpg",
  "Img/faioum.png",
];
let ci = 0;
setInterval(function () {
  ci++;
  if (ci === images.length) {
    ci = 0;
  }
  nav.style.backgroundImage =
    'linear-gradient(to right, rgba(0, 0, 0, 0.39), #00000082), url("' +
    images[ci] +
    '")';
}, 1000);
let cc = document.getElementById("cc");
let a = 0;
cc.onclick = function () {
  a++;
  if (a === 1) {
    vid1.style.display = "flex";
    vid1.style.justifyContent = "center";
    vid1.style.alignItems = "center";
    cc.style.backgroundColor = "rgb(216, 179, 72)";
    cc.style.backgroundImage = "none";

    behara1.style.display = "none";
    Cairo1.style.display = "none";
    alex1.style.display = "none";
  } else {
    vid1.style.display = "none";
    a = 0;
    if (aa === 1) {
      cc.style.backgroundImage = bck;
      cc.style.color = "white";
    } else {
      cc.style.backgroundImage = "";
      cc.style.backgroundColor = "#f5f1e8";
      cc.style.color = " #3b2a1a";
    }
  }
};

let ll = document.getElementById("ll");
let li = document.getElementById("li");
let overlay = document.getElementById("overlay");
let gov1 = document.getElementById("gov1");
let Qr1 = document.getElementById("Qr1");
let Qr = document.getElementById("Qr");
let man = document.getElementById("man");
let al = document.getElementById("al");
let ak = document.getElementById("ak");
let search2 = document.getElementById("search2");
let logo1 = document.getElementById("logo1");
let a2 = 0;
ll.onclick = function () {
  a2++;
  if (a2 > 1) {
    a2 = 0;
  }
  if (a2 === 1) {
    li.style.transform = "scaleY(1)";
    overlay.style.display = "block";
  }
};

overlay.onclick = function () {
  a2 = 0;
  li.style.transform = "scaleY(0)";
  overlay.style.display = "none";
  Qr.style.display = "";
  man.style.display = "";
  gov1.style.display = "";
  Qr1.style.display = "";
  logo1.style.display = "";
  ak.style.display = "";
  al.style.display = "";
  search2.style.display = "";
  search.style.position = "";
  search.style.zIndex = "";
  search.style.width = "";
  search.style.top = "";
  search.style.right = "";
  search.style.transform = "translateX(0%)";
};

logo1.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
  li.style.transform = "scaleY(0)";
  overlay.style.display = "none";
  a2 = 0;
};

Qr1.onclick = function () {
  Qr.style.display = "flex";
  man.style.display = "none";
  gov1.style.display = "none";
  al.style.display = "none";
  Qr1.style.display = "none";
  logo1.style.display = "none";
  search2.style.display = "none";
  ak.style.display = "none";
};

search2.onclick = function () {
  search.style.position = "fixed";
  search.style.zIndex = "3000";
  search.style.width = "50%";
  search.style.top = "5px";
  search.style.right = "50%";
  search.style.transform = "translateX(50%)";
  li.style.transform = "scaleY(0)";
};

const logo = document.getElementById("logo");
gov1.onclick = function () {
  li.style.transform = "scaleY(0)";
  overlay.style.display = "none";
  a2 = 0;
};
logo.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

let behara = document.getElementById("behara"); //زر الفتح
let Cairo = document.getElementById("Cairo");
let alex = document.getElementById("alex");
let behara1 = document.getElementById("behara1"); //الكرت نفسة
let Cairo1 = document.getElementById("cairo1");
let alex1 = document.getElementById("alex1");
//قفل اخيار الرحلة وفتح حجز الرحلة
behara.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  if (aa === 1) {
    cc.style.backgroundImage = bck;
  } else {
    // cc.style.backgroundImage = "";
    cc.style.backgroundColor = "#f5f1e8";
  }
  a = 0;
  behara1.style.display = "flex";
  Cairo1.style.display = "none";
  alex1.style.display = "none";
};
Cairo.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  if (aa === 1) {
    cc.style.backgroundImage = bck;
  } else {
    // cc.style.backgroundImage = "";
    cc.style.backgroundColor = "#f5f1e8";
  }
  a = 0;
  behara1.style.display = "none";
  Cairo1.style.display = "flex";
  alex1.style.display = "none";
};
alex.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  if (aa === 1) {
    cc.style.backgroundImage = bck;
  } else {
    // cc.style.backgroundImage = "";
    cc.style.backgroundColor = "#f5f1e8";
  }
  a = 0;
  behara1.style.display = "none";
  Cairo1.style.display = "none";
  alex1.style.display = "flex";
};
let vid1 = document.getElementById("vid1");
let all = document.getElementById("all");
let by = document.getElementById("by");
let sd = document.getElementById("sd");
let body = document.getElementById("body");
let main = document.getElementById("main");
let dark = document.getElementById("dark");
let white = document.getElementById("white");
let header = document.getElementById("header");
let footer = document.getElementById("footer");
let cardTexts = document.querySelectorAll(".img h2, .img span, .img a");
let c = document.getElementById("c");
let aa = 0;
let bck = "linear-gradient(to right, rgb(18, 39, 62), #000000)";
let wit = "";
if (window.localStorage.getItem("backgroundImagedark") === "1") {
  aa = 1;
  body.style.backgroundImage = bck;
  c.style.backgroundImage = bck;
  footer.style.backgroundImage = bck;
  main.style.color = "white";
  dark.src = "Img/dark1";
  behara1.style.backgroundImage = bck;
  Cairo1.style.backgroundImage = bck;
  vid1.style.backgroundImage = bck;
  alex1.style.backgroundImage = bck;
  header.style.backgroundImage =
    "linear-gradient(to right, rgba(18, 39, 62, 0.43), #00000073)";
  cc.style.backgroundImage = bck;
  cc.style.color = "white";
  for (let i = 0; i < cardTexts.length; i++) {
    cardTexts[i].style.color = "#f5f1e8";
  }
}

function dark00() {
  aa++;
  if (aa === 1) {
    window.localStorage.setItem("backgroundImagedark", "1");
    console.log("amr");
    body.style.backgroundImage = bck;
    c.style.backgroundImage = bck;
    main.style.color = "white";
    dark.src = "Img/dark1";
    behara1.style.backgroundImage = bck;
    footer.style.backgroundImage = bck;
    Cairo1.style.backgroundImage = bck;
    vid1.style.backgroundImage = bck;
    alex1.style.backgroundImage = bck;
    header.style.backgroundImage =
      "linear-gradient(to right, rgba(18, 39, 62, 0.43), #00000073)";
    for (let i = 0; i < cardTexts.length; i++) {
      cardTexts[i].style.color = "#f5f1e8";
    }
    if (a === 1) {
      cc.style.backgroundColor = "rgb(216, 179, 72)";
      cc.style.backgroundImage = "none";
      cc.style.color = "rgb(18, 39, 62)";
    } else {
      cc.style.backgroundColor = "white";
      cc.style.backgroundImage = bck;
      cc.style.color = "white";
    }
  } else {
    console.log("amr1");
    dark.src = "Img/dark";
    body.style.backgroundImage = wit;
    c.style.backgroundImage = wit;
    footer.style.backgroundImage = wit;
    behara1.style.backgroundImage = wit;
    Cairo1.style.backgroundImage = wit;
    vid1.style.backgroundImage = wit;
    alex1.style.backgroundImage = wit;
    header.style.backgroundImage = wit;
    for (let i = 0; i < cardTexts.length; i++) {
      cardTexts[i].style.color = "";
    }
    cc.style.color = "rgb(18, 39, 62)";
    if (a === 1) {
      cc.style.backgroundColor = "rgb(216, 179, 72)";
      cc.style.backgroundImage = "none";
    } else {
      cc.style.backgroundColor = "#f5f1e8";
      cc.style.backgroundImage = "";
    }
    main.style.color = "";
    window.localStorage.setItem("backgroundImagedark", "0");
    aa = 0;
  }
  updateFilterButtons();
}
window.addEventListener("pageshow", function () {
  if (localStorage.getItem("backgroundImagedark") === "1") {
    aa = 1;
  } else {
    aa = 0;
  }

  updateFilterButtons();
});
window.onscroll = function () {
  if (window.scrollY >= 10) {
    if (aa === 1) {
      header.style.backgroundImage = bck;
    } else {
      header.style.backgroundColor = "#f5f1e8";
    }
  } else if (window.scrollY < 10) {
    header.style.backgroundColor = "";
    header.style.backgroundImage = "";
  }
};

dark.onclick = dark00;

const search = document.getElementById("search");
const k = document.querySelectorAll(".img > div");
const vid = document.getElementById("vid");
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
function updateFilterButtons() {
  all.style.backgroundImage = "";
  by.style.backgroundImage = "";
  sd.style.backgroundImage = "";

  all.style.backgroundColor = "#f5f1e8";
  by.style.backgroundColor = "#f5f1e8";
  sd.style.backgroundColor = "#f5f1e8";

  all.style.color = " #3b2a1a";
  by.style.color = " #3b2a1a";
  sd.style.color = " #3b2a1a";

  if (aa === 1) {
    all.style.backgroundImage = bck;
    by.style.backgroundImage = bck;
    sd.style.backgroundImage = bck;

    all.style.color = "white";
    by.style.color = "white";
    sd.style.color = "white";
  }
  if (elasas === "all") {
    all.style.backgroundImage = "none";
    all.style.backgroundColor = "rgb(216, 179, 72)";
    all.style.color = "rgb(18, 39, 62)";
  } else if (elasas === "ph") {
    by.style.backgroundImage = "none";
    by.style.backgroundColor = "rgb(216, 179, 72)";
    by.style.color = "rgb(18, 39, 62)";
  } else {
    sd.style.backgroundImage = "none";
    sd.style.backgroundColor = "rgb(216, 179, 72)";
    sd.style.color = "rgb(18, 39, 62)";
  }
}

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

let mohavza = document.querySelectorAll("img[rg]");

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
  updateFilterButtons();
};

by.onclick = function () {
  elasas = "ph";
  search1();
  updateFilterButtons();
  vid.style.display = "none";
};

sd.onclick = function () {
  elasas = "kp";
  search1();
  updateFilterButtons();
  vid.style.display = "none";
};

let hearts = document.querySelectorAll(".img3");

for (let i = 0; i < hearts.length; i++) {
  let heart = hearts[i];
  let id = heart.parentElement.dataset.id;

  if (localStorage.getItem("favorite" + id) === "yes") {
    heart.src = "Img/heart1.png";
  } else {
    heart.src = "Img/heart.png";
  }

  heart.onclick = function () {
    if (localStorage.getItem("favorite" + id) === "yes") {
      localStorage.removeItem("favorite" + id);
      heart.src = "Img/heart.png";
    } else {
      localStorage.setItem("favorite" + id, "yes");
      heart.src = "Img/heart1.png";
    }
  };
}
