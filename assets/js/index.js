// ^ Write your JavaScript code here


//11111111111

var themetoggleBtn = document.getElementById("theme-toggle-button");
if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}
themetoggleBtn.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");
    if (document.documentElement.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");}
    var isDark = document.documentElement.classList.contains("dark");
    themetoggleBtn.setAttribute("aria-pressed", isDark);
});




//2222222222222

document.addEventListener("DOMContentLoaded", function() {
  var navLinks = document.querySelectorAll(".nav-links a");
  var underline = document.querySelector(".nav-links::after"); 
  var underlineDiv = document.createElement("div");
  underlineDiv.classList.add("nav-underline");
  document.querySelector(".nav-links").appendChild(underlineDiv);


  underlineDiv.style.position = "absolute";
  underlineDiv.style.bottom = "0";
  underlineDiv.style.height = "2px";
  underlineDiv.style.transition = "left 0.3s ease, width 0.3s ease";

  function updateUnderline() {
    var scrollPos = window.scrollY + 120; 
    navLinks.forEach(function(link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (!section) return;

      var sectionTop = section.offsetTop;
      var sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        var linkRect = link.getBoundingClientRect();
        var parentRect = link.parentElement.getBoundingClientRect();

        underlineDiv.style.width = linkRect.width + "px";
        underlineDiv.style.left = (linkRect.left - parentRect.left) + "px";

        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateUnderline);

  navLinks.forEach(function(link) {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute("href"));
      if (!target) return;

      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: "smooth"
      });
      updateUnderline();
    });
  });
  updateUnderline();
});

//33333333333


var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");


filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
  
    filterButtons.forEach((b) => b.classList.remove("active"));

 
    btn.classList.add("active");

    var filter = btn.getAttribute("data-filter");

    portfolioItems.forEach((item) => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none"; 
      }
    });
  });
});

//44444444444
var carousel = document.getElementById("testimonials-carousel");
var cards = Array.from(carousel.children);

var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");

var visibleCount = 3;
var totalCards = cards.length;
var maxIndex = totalCards - visibleCount; // = 3

let currentIndex = 0;


carousel.style.display = "flex";
carousel.style.transition = "transform 0.6s ease-in-out";
carousel.style.willChange = "transform";

function updateCarousel() {
  var cardWidth = cards[0].getBoundingClientRect().width;

  
  carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

  indicators.forEach((indicator, i) => {
  if (i === currentIndex) {
    indicator.classList.add("active");
    indicator.setAttribute("aria-selected", "true");
  } else {
    indicator.classList.remove("active");
    indicator.setAttribute("aria-selected", "false");
  }
});
}


nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex > maxIndex) currentIndex = 0;
  updateCarousel();
});


prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = maxIndex;
  updateCarousel();
});


indicators.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentIndex = i;
    updateCarousel();
  });
});

updateCarousel();

//55555555555


var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");

var SIDEBAR_WIDTH = 320; // w-80 = 320px

function openSettings() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");

  settingsToggle.style.transform = `translate(-${SIDEBAR_WIDTH}px, -50%)`;
  settingsToggle.setAttribute("aria-expanded", "true");
}

function closeSettingsPanel() {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");

  settingsToggle.style.transform = "translateY(-50%)";
  settingsToggle.setAttribute("aria-expanded", "false");
}

settingsToggle.addEventListener("click", () => {
  var isOpen = settingsToggle.getAttribute("aria-expanded") === "true";
  isOpen ? closeSettingsPanel() : openSettings();
});

closeSettings.addEventListener("click", closeSettingsPanel);

var fontOptions = document.querySelectorAll(".font-option");

fontOptions.forEach(btn => {
  btn.addEventListener("click", () => {

    // remove active from all
    fontOptions.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-checked", "false");
    });

    // add active to clicked
    btn.classList.add("active");
    btn.setAttribute("aria-checked", "true");

    var font = btn.dataset.font;

    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add(`font-${font}`);

    localStorage.setItem("siteFont", font);
  });
});

var savedFont = localStorage.getItem("siteFont");

if (savedFont) {
  document.body.classList.add(`font-${savedFont}`);

  fontOptions.forEach(btn => {
    if (btn.dataset.font === savedFont) {
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
    }
  });
}


var colorsGrid = document.getElementById("theme-colors-grid");

var themeColors = [
  { from: "#7063F3", to: "#825EF5" }, 
  { from: "#1CB5E0", to: "#3A7BD5" }, 
  { from: "#1D976C", to: "#93F9B9" }, 
  { from: "#F76C2C", to: "#F05377" }, 
  { from: "#F43B47", to: "#FF6A6A" }  
];

let colorButtons = [];

themeColors.forEach((color, index) => {
  var btn = document.createElement("button");
  btn.className = "theme-color";

 
  btn.style.background = `linear-gradient(135deg, ${color.from}, ${color.to})`;

  btn.addEventListener("click", () => {
  
    colorButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.documentElement.style.setProperty("--primary-from", color.from);
    document.documentElement.style.setProperty("--primary-to", color.to);

    localStorage.setItem("themeFrom", color.from);
    localStorage.setItem("themeTo", color.to);
    localStorage.setItem("themeIndex", index);
  });

  colorsGrid.appendChild(btn);
  colorButtons.push(btn);
});

var savedFrom = localStorage.getItem("themeFrom");
var savedTo = localStorage.getItem("themeTo");
var savedIndex = localStorage.getItem("themeIndex");

if (savedFrom && savedTo) {
  document.documentElement.style.setProperty("--primary-from", savedFrom);
  document.documentElement.style.setProperty("--primary-to", savedTo);
}

if (savedIndex !== null && colorButtons[savedIndex]) {
  colorButtons[savedIndex].classList.add("active");
}



var resetBtn = document.getElementById("reset-settings");

resetBtn.addEventListener("click", () => {
  // Reset color
  document.documentElement.style.setProperty("--primary-color", "#6366f1");
  localStorage.removeItem("themeColor");

  // Reset font
  document.body.classList.remove("font-alexandria", "font-cairo");
  document.body.classList.add("font-tajawal");
  localStorage.setItem("siteFont", "tajawal");

  fontOptions.forEach(btn => {
    btn.classList.remove("active");
    btn.setAttribute("aria-checked", "false");

    if (btn.dataset.font === "tajawal") {
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
    }
  });
});

//66666666666

const scrollBtn = document.getElementById("scroll-to-top");

// إظهار / إخفاء الزرار حسب الـ scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
});

// الرجوع لأعلى الصفحة
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
