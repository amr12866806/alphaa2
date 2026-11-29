window.onload = function () {
  const splash = document.createElement("div");
  splash.style.position = "fixed";
  splash.style.inset = "0";
  splash.style.backgroundColor = "rgb(245, 243, 239)";
  splash.style.display = "flex";
  splash.style.alignItems = "center";
  splash.style.justifyContent = "center";
  splash.style.zIndex = "99999";
  splash.style.opacity = "1";
  splash.style.transition = "opacity 0.8s ease";

  const logo = document.createElement("img");
  logo.src = "Img/logo.png";
  logo.alt = "Logo";
  logo.style.maxWidth = "220px";
  logo.style.maxHeight = "220px";
  logo.style.objectFit = "contain";

  // لو الصورة مش لقيت مسارها، هنعرف فوراً في الـ Console
  logo.onerror = function () {
    console.error("تعذر تحميل الصورة من المسار:", logo.src);
  };

  splash.appendChild(logo);
  document.body.appendChild(splash);

  setTimeout(function () {
    splash.style.opacity = "0";
    splash.style.pointerEvents = "none";

    setTimeout(function () {
      splash.remove();
    }, 800);
  }, 1500);
};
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
    c1.style.display = "";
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
  sd.style.backgroundColor = "rgb(216, 179, 72)";
  sd.style.backgroundImage = "none";
  by.style.backgroundColor = "";
  by.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
  all.style.backgroundColor = "";
  all.style.backgroundImage =
    "linear-gradient(to right, var(--minColor), #0000009a)";
  search1();
};
