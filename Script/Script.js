let b = document.getElementById("c");
let page = document.getElementById("page");
setTimeout(function () {
  b.classList.add("A");
  page.style.display = "grid";
}, 1000);

let nav = document.getElementById("nav");
let images = ["Img/nev.jpg", "Img/nav3.jpg", "Img/nav2.jpg"];
let ci = 0;
setInterval(function () {
  ci++;
  if (ci === images.length) {
    ci = 0;
  }
  nav.style.backgroundImage = `linear-gradient(to right, rgba(0, 0, 0, 0.39), #00000082), url("${images[ci]}")`;
}, 2000);
let cc = document.getElementById("cc");
let a = 0;
cc.onclick = function () {
  a++;
  if (a === 1) {
    vid1.style.display = "flex";
    vid1.style.justifyContent = "center";
    cc.style.backgroundColor = "rgb(216, 179, 72)";
    cc.style.backgroundImage = "none";
    cc.textContent = "حجز رحله";
    behara1.style.display = "none";
    Cairo1.style.display = "none";
    alex1.style.display = "none";
    sinai1.style.display = "none";
  } else {
    vid1.style.display = "";
    a = 0;
    if (aa === 1) {
      cc.style.backgroundImage = bck;
      cc.style.color = "white";
    } else {
      cc.style.backgroundImage = "";
      cc.style.backgroundImage = "linear-gradient(to left, #ffffff, #f3c65f)";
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
let logo1 = document.getElementById("logo1");
let a2 = 0;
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
  chat.style.display = "";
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

let behara = document.getElementById("behara"); //زر الفتح
let Cairo = document.getElementById("Cairo");
let alex = document.getElementById("alex");
let sinai = document.getElementById("sinai");
let behara1 = document.getElementById("behara1"); //الكرت نفسة
let Cairo1 = document.getElementById("cairo1");
let alex1 = document.getElementById("alex1");
let sinai1 = document.getElementById("sinai1");

behara.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  cc.textContent = "السابق";
  if (aa === 1) {
    cc.style.backgroundImage = bck;
  } else {
    cc.style.backgroundImage = "linear-gradient(to left, #ffffff, #f3c65f)";
  }
  a = 0;
  behara1.style.display = "flex";
  Cairo1.style.display = "none";
  alex1.style.display = "none";
  sinai1.style.display = "none";
};
Cairo.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  cc.textContent = "السابق";
  if (aa === 1) {
    cc.style.backgroundImage = bck;
  } else {
    cc.style.backgroundImage = "linear-gradient(to left, #ffffff, #f3c65f)";
  }
  a = 0;
  behara1.style.display = "none";
  Cairo1.style.display = "flex";
  alex1.style.display = "none";
  sinai1.style.display = "none";
};
alex.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  cc.textContent = "السابق";
  if (aa === 1) {
    cc.style.backgroundImage = bck;
  } else {
    cc.style.backgroundImage = "linear-gradient(to left, #ffffff, #f3c65f)";
  }
  a = 0;
  behara1.style.display = "none";
  Cairo1.style.display = "none";
  alex1.style.display = "flex";
  sinai1.style.display = "none";
};
sinai.onclick = function () {
  vid1.style.display = "";
  cc.style.backgroundColor = "";
  cc.textContent = "السابق";
  if (aa === 1) {
    cc.style.backgroundImage = bck;
  } else {
    cc.style.backgroundImage = "linear-gradient(to left, #ffffff, #f3c65f)";
  }
  a = 0;
  behara1.style.display = "none";
  Cairo1.style.display = "none";
  alex1.style.display = "none";
  sinai1.style.display = "flex";
};

let dark = document.getElementById("dark");
let vid1 = document.getElementById("vid1");
let all = document.getElementById("all");
let by = document.getElementById("by");
let sd = document.getElementById("sd");
let body = document.getElementById("body");
let white = document.getElementById("white");
let header = document.getElementById("header");
let headChat = document.getElementById("headChat");
let logo2 = document.getElementById("logo2");
let qus = document.getElementById("qus");
let Texts = document.querySelectorAll("h2,span,a,div");
let c = document.getElementById("c");
let aa = 0;
let bck = "linear-gradient(to right, rgb(18, 39, 62), #000000)";
let wit = "";

if (window.localStorage.getItem("backgrounddark") === "1") {
  aa++;
  body.style.backgroundImage = bck;
  c.style.backgroundImage = bck;
  dark.src = "Img/dark1";
  behara1.style.backgroundImage = bck;
  Cairo1.style.backgroundImage = bck;
  sinai1.style.backgroundImage = bck;
  if (qus) {
    qus.style.backgroundImage = bck;
  }
  vid1.style.backgroundImage = bck;
  headChat.style.backgroundImage = bck;
  logo2.src = "Img/logo.png";
  alex1.style.backgroundImage = bck;
  li.style.backgroundImage = bck;
  header.style.backgroundImage =
    "linear-gradient(to right, rgba(18, 39, 62, 0.43), #00000073)";
  cc.style.backgroundImage = bck;
  for (let i = 0; i < Texts.length; i++) {
    Texts[i].style.color = "#f5f1e8";
  }
}

function hh() {
  if (localStorage.getItem("backgrounddark") === "1") {
    aa++;
    console.log("amr");
    body.style.backgroundImage = bck;
    c.style.backgroundImage = bck;
    dark.src = "Img/dark1";
    behara1.style.backgroundImage = bck;
    Cairo1.style.backgroundImage = bck;
    vid1.style.backgroundImage = bck;
    sinai1.style.backgroundImage = bck;
    headChat.style.backgroundImage = bck;
    logo2.src = "Img/logo.png";
    if (qus) {
      qus.style.backgroundImage = bck;
    }
    alex1.style.backgroundImage = bck;
    li.style.backgroundImage = bck;
    header.style.backgroundImage =
      "linear-gradient(to right, rgba(18, 39, 62, 0.43), #00000073)";
    for (let i = 0; i < Texts.length; i++) {
      Texts[i].style.color = "#f5f1e8";
    }
    if (a === 1) {
      cc.style.backgroundColor = "rgb(216, 179, 72)";
      cc.style.color = "rgb(18, 39, 62)";
    } else {
      cc.style.backgroundColor = "";
      cc.style.backgroundImage = bck;
    }
  } else {
    console.log("amr1");
    dark.src = "Img/dark";
    body.style.backgroundImage = wit;
    c.style.backgroundImage = wit;
    behara1.style.backgroundImage = wit;
    headChat.style.backgroundImage = wit;
    logo2.src = "Img/Logob";
    Cairo1.style.backgroundImage = wit;
    sinai1.style.backgroundImage = wit;
    li.style.backgroundImage = wit;
    vid1.style.backgroundImage = wit;
    alex1.style.backgroundImage = wit;
    if (qus) {
      qus.style.backgroundImage = wit;
    }
    header.style.backgroundImage = wit;
    for (let i = 0; i < Texts.length; i++) {
      Texts[i].style.color = "";
    }
    cc.style.color = "";
    if (a === 1) {
      cc.style.backgroundColor = "rgb(216, 179, 72)";
      cc.style.backgroundImage = "none";
    } else {
      cc.style.backgroundImage = "";
    }
    aa = 0;
  }
  updateFilterButtons();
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

  updateFilterButtons();
});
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

let search = document.getElementById("search");
let k = document.querySelectorAll(".img > div");
let vid = document.getElementById("vid");
let section = document.querySelector(".img");

let no = document.createElement("p");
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
  search1(); //دي بترج الفيد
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

let btn = document.getElementById("btn");
let chat = document.getElementById("chat");

btn.onclick = function () {
  chat.style.display = "block";
  overlay.style.display = "block";
};
let chatmain = document.getElementById("chatmain");
let input1 = document.getElementById("input1");
let input2 = document.getElementById("input2");

let questions = [
  "الاهرامات", // 0
  "الاقصر", // 1
  "اسوان", // 2
  "المتحف المصري", // 3
  "السلاموني", // 4
  "شايف", // 5
  "نور", // 6
  "اسماء", // 7
  "محمود", // 8
  "معاذ", // 9
  "اكبرلي", //10
];

let answers = [
  "أهرامات الجيزة من عجائب الدنيا السبع.", // 0
  "الأقصر فيها ثلث آثار العالم زي معبد الكرنك.", // 1
  "أسوان بتتميز بمعبد أبو سمبل وجزيرة فيلة.", // 2
  "المتحف المصري الكبير فيه كنوز توت عنخ آمون.", // 3
  "ايه يملك ",
  "رايق يحبيبي والله", // 5
  "الجوهره و الملكه 😂", // 6
  "العقله الراسيه اللي مش فارق معاه اسمها فوق واللا تحت😂", // 7
  "نور وانت رقم واحد يعم❤️(نور معاك عشان منعلش مشاكل😂)", // 8
  "روح جلب عمرو الرايق يحبيبي والله❤️❤️😂", // 9
  "من عيني اتفضل😂😂", //10
];

function qus1() {
  let text = input1.value.trim();
  if (!text) return;

  let qusDiv = document.createElement("div");
  qusDiv.id = "qus";
  qusDiv.textContent = text;

  if (aa === 1) {
    qusDiv.style.backgroundImage = bck;
  } else {
    qusDiv.style.backgroundImage = wit;
  }

  chatmain.appendChild(qusDiv);

  let Text = normalizeArabic(text);

  let reply = "مش عندي معلومة عن الكلمة دي.";

  for (let i = 0; i < questions.length; i++) {
    let q = normalizeArabic(questions[i]);

    if (Text.includes(q)) {
      reply = answers[i];
      break;
    }
    if (q.includes(Text) && Text.length >= 4) {
      reply = answers[i];
      break;
    }
  }

  let ansDiv = document.createElement("div");
  ansDiv.id = "ans";
  ansDiv.textContent = reply;
  chatmain.appendChild(ansDiv);
  input1.value = "";
  chatmain.scrollTop = chatmain.scrollHeight;
}

input2.addEventListener("click", qus1);
input1.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    qus1();
  }
});
