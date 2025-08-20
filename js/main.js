let header = document.getElementById("header");
window.addEventListener("scroll", function () {
  const nav = document.getElementById("navbar");

  if (window.scrollY > 0) {
    // تغيير اللون بعد التمرير 50px
    nav.classList.add("scrolled");
    header.style.position = "fixed";
    header.style.zIndex = "10";
    header.style.width = "100%";
  } else {
    header.style.position = "relative";
    nav.classList.remove("scrolled");
  }
});

let pizza = document.getElementById("pizza");
let piz = document.getElementById("piz");
let icon = document.getElementById("icon");

let burger = document.getElementById("burger");
let bur = document.getElementById("bur");
let icon2 = document.getElementById("icon2");

let bread = document.getElementById("bread");
let bre = document.getElementById("bre");
let icon3 = document.getElementById("icon3");

let seafoods = document.getElementById("seafoods");
let sea = document.getElementById("sea");
let icon4 = document.getElementById("icon4");

let coffee = document.getElementById("coffee");
let cof = document.getElementById("cof");
let icon5 = document.getElementById("icon5");

let chicken = document.getElementById("chicken");
let chi = document.getElementById("chi");
let icon6 = document.getElementById("icon6");

pizza.onmouseover = function () {
  piz.style.color = "#ff3927";
  icon.style.backgroundColor = "black";
  icon.style.color = "white";
};
pizza.onmouseout = function () {
  piz.style.color = "black";
  icon.style.backgroundColor = "white";
  icon.style.color = "black";
};

burger.onmouseover = function () {
  bur.style.color = "#ff3927";
  icon2.style.backgroundColor = "black";
  icon2.style.color = "white";
};
burger.onmouseout = function () {
  bur.style.color = "black";
  icon2.style.backgroundColor = "white";
  icon2.style.color = "black";
};

bread.onmouseover = function () {
  bre.style.color = "#ff3927";
  icon3.style.backgroundColor = "black";
  icon3.style.color = "white";
};

bread.onmouseout = function () {
  bre.style.color = "black";
  icon3.style.backgroundColor = "white";
  icon3.style.color = "black";
};
/*
=====
*/
seafoods.onmouseover = function () {
  sea.style.color = "#ff3927";
  icon4.style.backgroundColor = "black";
  icon4.style.color = "white";
};
seafoods.onmouseout = function () {
  sea.style.color = "black";
  icon4.style.backgroundColor = "white";
  icon4.style.color = "black";
};

coffee.onmouseover = function () {
  cof.style.color = "#ff3927";
  icon5.style.backgroundColor = "black";
  icon5.style.color = "white";
};
coffee.onmouseout = function () {
  cof.style.color = "black";
  icon5.style.backgroundColor = "white";
  icon5.style.color = "black";
};

chicken.onmouseover = function () {
  chi.style.color = "#ff3927";
  icon6.style.backgroundColor = "black";
  icon6.style.color = "white";
};

chicken.onmouseout = function () {
  chi.style.color = "black";
  icon6.style.backgroundColor = "white";
  icon6.style.color = "black";
};
