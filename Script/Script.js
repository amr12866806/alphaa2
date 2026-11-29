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

function search1() {
  const query = normalizeArabic(search.value.trim());
  let matched = 0;

  for (let i = 0; i < k.length; i++) {
    const title = normalizeArabic(k[i].querySelector("h2").textContent.trim());
    if (query === "" || title.includes(query)) {
      k[i].style.display = "";
      matched++;
    } else {
      k[i].style.display = "none";
    }
  }

  if (query !== "" && matched === 0) {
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
