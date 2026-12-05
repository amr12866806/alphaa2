let a = document.getElementById("a");
let aa = document.getElementById("aa");
let b = document.getElementById("b");
let bb = document.getElementById("bb");
let c = document.getElementById("c");
let cc = document.getElementById("cc");
let d = document.getElementById("d");
let dd = document.getElementById("dd");
let a1 = 0;
a.onclick = function () {
  a1++;
  if (a1 === 1) {
    aa.style.display = "block";
  } else {
    aa.style.display = "";
    a1 = 0;
  }
};

let b1 = 0;
b.onclick = function () {
  b1++;
  if (b1 === 1) {
    bb.style.display = "block";
  } else {
    bb.style.display = "";
    b1 = 0;
  }
};

let c1 = 0;
c.onclick = function () {
  c1++;
  if (c1 === 1) {
    cc.style.display = "block";
  } else {
    cc.style.display = "";
    c1 = 0;
  }
};

let d1 = 0;
d.onclick = function () {
  d1++;
  if (d1 === 1) {
    dd.style.display = "block";
  } else {
    dd.style.display = "";
    d1 = 0;
  }
};
