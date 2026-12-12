let map = document.getElementById("map");
let cc = document.getElementById("cc");
let ccSpan = document.querySelector("#cc span");
let vid1 = document.getElementById("vid1");
let page = document.getElementById("page");
let nav = document.getElementById("nav");
let images = ["Img/ram2.jpg", "Img/ram1.jpg", "Img/ram3.webp", "Img/ram4.webp"];
let a = 0;
let aa = 0;
let bck = "linear-gradient(to right, #12110f, #12110f)";
let wit = "";
let behara = document.getElementById("behara"); // زر الفتح
let Cairo = document.getElementById("Cairo");
let alex = document.getElementById("alex");
let sinai = document.getElementById("sinai");
let behara1 = document.getElementById("behara1"); // الكرت نفسه
let Cairo1 = document.getElementById("cairo1");
let alex1 = document.getElementById("alex1");
let sinai1 = document.getElementById("sinai1");
let li = document.getElementById("li");
let ll = document.getElementById("ll");
let overlay = document.getElementById("overlay");
let gov1 = document.getElementById("gov1");
let Qr1 = document.getElementById("Qr1");
let Qr = document.getElementById("Qr");
let man = document.getElementById("man");
let al = document.getElementById("al");
let ak = document.getElementById("ak");
let logo1 = document.getElementById("logo1");
let a2 = 0;
let dark = document.getElementById("dark");
let all = document.getElementById("all");
let by = document.getElementById("by");
let lli = document.getElementById("lli");
let sd = document.getElementById("sd");
let body = document.getElementById("body");
let white = document.getElementById("white");
let header = document.getElementById("header");
let logo2 = document.getElementById("logo2");
let kk = document.getElementById("kk");
let qus = document.getElementById("qus");
let Texts = document.querySelectorAll("h2,span,a,div");
let c = document.getElementById("c");
let box = document.querySelectorAll("section .img div");
let btn = document.querySelectorAll(".img a");
let btn1 = document.querySelectorAll(".rahla div span ,.rahla div a");
let h2 = document.querySelectorAll(".img h2");
let search = document.getElementById("search");
let k = document.querySelectorAll(".img > div");
let vid = document.getElementById("vid");
let section = document.querySelector(".img");
let no = document.createElement("p");
let hearts = document.querySelectorAll(".img3");
let elasas = "all";
let mohavza = document.querySelectorAll("img[rg]");
//-------------------------------------------------
setTimeout(function () {
  c.classList.add("A");
  page.style.display = "grid";
}, 1000);
let ci = 0;
//-------------------------------------------
if (window.localStorage.getItem("backgrounddark") === "1") {
  aa++;
  body.style.backgroundImage = bck;
  c.style.backgroundImage = bck;
  dark.src = "Img/dark1";
  lli.src = "Img/dr1.webp";
  logo2.src = "Img/logo.png";
  behara1.style.backgroundImage = bck;
  Cairo1.style.backgroundImage = bck;
  sinai1.style.backgroundImage = bck;
  vid1.style.backgroundImage = bck;
  alex1.style.backgroundImage = bck;
  li.style.backgroundImage = bck;
  header.style.backgroundImage =
    "linear-gradient(to right, rgba(18, 39, 62, 0.43), #00000073)";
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
  if (a === 1) {
    cc.style.backgroundColor = "#12110f";
    cc.style.color = "white";
    ccSpan.style.color = "white";
    map.src = "Img/map1.webp";
  } else {
    cc.style.backgroundColor = "#c29b61";
    cc.style.color = "#12110f";
    ccSpan.style.color = "#12110f";
    map.src = "Img/map.webp";
  }
}
function hh() {
  if (localStorage.getItem("backgrounddark") === "1") {
    aa = 1;
    console.log("amr");
    body.style.backgroundImage = bck;
    c.style.backgroundImage = bck;
    dark.src = "Img/dark1";
    logo2.src = "Img/logo.png";
    behara1.style.backgroundImage = bck;
    Cairo1.style.backgroundImage = bck;
    vid1.style.backgroundImage = bck;
    sinai1.style.backgroundImage = bck;
    alex1.style.backgroundImage = bck;
    lli.src = "Img/dr1.webp";
    li.style.backgroundImage = bck;
    kk.src = "Img/logo.png";
    header.style.backgroundImage = bck;
    if (a === 1) {
      cc.style.backgroundColor = "#12110f";
      cc.style.color = "white";
      ccSpan.style.color = "white";
      if (map) map.src = "Img/map1.webp";
    } else {
      cc.style.backgroundColor = "#c29b61";
      cc.style.color = "#12110f";
      ccSpan.style.color = "#12110f";
      map.src = "Img/map.webp";
    }
    for (let i = 0; i < Texts.length; i++) {
      Texts[i].style.color = "#b8b0a4";
    }
    for (let i = 0; i < btn.length; i++) {
      btn[i].style.backgroundColor = "#c29b61";
      btn[i].style.color = "#12110f";
    }
    for (let i = 0; i < btn1.length; i++) {
      btn1[i].style.backgroundColor = "#c29b61";
      btn1[i].style.color = "#12110f";
    }
    for (let i = 0; i < h2.length; i++) {
      h2[i].style.color = "#f5f0e6";
    }
    for (let i = 0; i < box.length; i++) {
      box[i].style.borderColor = "#8a8985";
      box[i].style.boxShadow = "0 0 10px #8a8985";
    }
  } else {
    console.log("amr1");
    dark.src = "Img/dark";
    logo2.src = "Img/Logob";
    body.style.backgroundImage = wit;
    c.style.backgroundImage = wit;
    behara1.style.backgroundImage = wit;
    Cairo1.style.backgroundImage = wit;
    sinai1.style.backgroundImage = wit;
    li.style.backgroundImage = wit;
    vid1.style.backgroundImage = wit;
    alex1.style.backgroundImage = wit;
    header.style.backgroundImage = wit;
    lli.src = "Img/dr.png";
    for (let i = 0; i < Texts.length; i++) {
      Texts[i].style.color = "";
    }
    for (let i = 0; i < btn.length; i++) {
      btn[i].style.backgroundColor = "";
      btn[i].style.color = "";
    }
    for (let i = 0; i < h2.length; i++) {
      h2[i].style.color = "";
    }
    for (let i = 0; i < btn1.length; i++) {
      btn1[i].style.backgroundColor = "";
      btn1[i].style.color = "";
    }
    for (let i = 0; i < box.length; i++) {
      box[i].style.borderColor = "";
      box[i].style.boxShadow = "0 0 10px #3b2a1a";
    }
    if (a === 1) {
      cc.style.backgroundColor = "#12110f";
      cc.style.color = "white";
      ccSpan.style.color = "white";
      map.src = "Img/map1.webp";
    } else {
      cc.style.backgroundColor = "";
      cc.style.color = "";
      ccSpan.style.color = "";
      map.src = "Img/map.webp";
    }
    aa = 0;
  }
  reset1();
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
window.addEventListener("pageshow", hh);
window.addEventListener("pageshow", function () {
  if (localStorage.getItem("backgrounddark") === "1") {
    aa = 1;
  } else {
    aa = 0;
  }
  reset1();
});
//----------------------------------------
setInterval(function () {
  ci++;
  if (ci === images.length) {
    ci = 0;
  }
  nav.style.backgroundImage = `linear-gradient(to right, rgba(0, 0, 0, 0.39), #00000082), url("${images[ci]}")`;
}, 2000);
//-------------------------------------------------
cc.onclick = function () {
  a++;
  if (a === 1) {
    vid1.style.display = "flex";
    vid1.style.justifyContent = "center";
    cc.style.backgroundColor = "#12110f";
    cc.style.color = "white";
    if (ccSpan) ccSpan.style.color = "white";
    if (map) map.src = "Img/map1.webp";
    behara1.style.display = "none";
    Cairo1.style.display = "none";
    alex1.style.display = "none";
    sinai1.style.display = "none";
  } else {
    vid1.style.display = "";
    a = 0;
    if (aa === 1) {
      cc.style.backgroundColor = "#c29b61";
      cc.style.color = "#12110f";
      if (ccSpan) ccSpan.style.color = "#12110f";
      if (map) map.src = "Img/map.webp";
    } else {
      cc.style.backgroundImage = "";
      cc.style.backgroundColor = "";
      cc.style.color = "";
      if (ccSpan) ccSpan.style.color = "";
      if (map) map.src = "Img/map.webp";
    }
  }
};
function reset() {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  cc.style.backgroundImage = "";
  a = 0;
  if (aa === 1) {
    cc.style.backgroundColor = "#c29b61";
    cc.style.color = "#12110f";
    if (ccSpan) ccSpan.style.color = "#12110f";
    if (map) map.src = "Img/map.webp";
  } else {
    cc.style.color = "";
    if (ccSpan) ccSpan.style.color = "";
    if (map) map.src = "Img/map.webp";
  }
}
behara.onclick = function () {
  reset();
  behara1.style.display = "flex";
  Cairo1.style.display = "none";
  alex1.style.display = "none";
  sinai1.style.display = "none";
};
Cairo.onclick = function () {
  reset();
  behara1.style.display = "none";
  Cairo1.style.display = "flex";
  alex1.style.display = "none";
  sinai1.style.display = "none";
};
alex.onclick = function () {
  reset();
  behara1.style.display = "none";
  Cairo1.style.display = "none";
  alex1.style.display = "flex";
  sinai1.style.display = "none";
};
sinai.onclick = function () {
  reset();
  behara1.style.display = "none";
  Cairo1.style.display = "none";
  alex1.style.display = "none";
  sinai1.style.display = "flex";
};
// ----------------------------------------
// -----------------------------------------
ll.onclick = function () {
  a2++;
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
  Qr.style.display = "block";
  man.style.display = "none";
  gov1.style.display = "none";
  al.style.display = "none";
  Qr1.style.display = "none";
  logo1.style.display = "none";
  ak.style.display = "none";
};
gov1.onclick = function () {
  li.style.transform = "scaleY(0)";
  overlay.style.display = "none";
  a2 = 0;
};
let logo = document.getElementById("logo");
logo.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
//-----------------------------------------------------
//-----------------------------------------------
no.textContent = "لا توجد محافظات مطابقة لبحثك.";
no.style.display = "none";
section.appendChild(no);
function normalizeArabic(h) {
  // مشكلة اسوان
  let k;
  k = h.replace(/[أإآ]/g, "ا");
  k = k.replace(/ى/g, "ي");
  k = k.replace(/ة/g, "ه");
  return k;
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
    // الرسالة اللي انا محضرها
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
//------------------------------------------
function reset1() {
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
    all.style.backgroundColor = " #c29b61";
    by.style.backgroundColor = "#c29b61";
    sd.style.backgroundColor = "#c29b61";
    all.style.color = "#12110f";
    by.style.color = "#12110f";
    sd.style.color = "#12110f";
  }
  if (elasas === "all") {
    all.style.backgroundImage = "none";
    all.style.backgroundColor = "#12110f";
    all.style.color = "white";
  } else if (elasas === "ph") {
    by.style.backgroundImage = "none";
    by.style.backgroundColor = "#12110f";
    by.style.color = "white";
  } else {
    sd.style.backgroundImage = "none";
    sd.style.backgroundColor = "#12110f";
    sd.style.color = "white";
  }
}
all.onclick = function () {
  elasas = "all";
  search1(); // دي بترجع الفيد
  reset1();
};
by.onclick = function () {
  elasas = "ph";
  search1();
  reset1();
  vid.style.display = "none";
};
sd.onclick = function () {
  elasas = "kp";
  search1();
  reset1();
  vid.style.display = "none";
};
//----------------------------------------
//----------------------------------------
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
//----------------------------------------------------
