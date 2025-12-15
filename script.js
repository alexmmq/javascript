// ДАННЫЕ СЛАЙДОВ — ПОД МАКЕТ 1:1
const slides = [
  {
    tabTitle: "ROSTOV-ON-DON, ADMIRAL",
    city: "Rostov-on-Don\nLCD admiral",
    area: "81 m2",
    time: "3.5 months",
    cost: "Upon request",
    image: "img/slide-admiral.jpg"
  },
  {
    tabTitle: "SOCHI THIEVES",
    city: "Sochi\nThieves",
    area: "105 m2",
    time: "4 months",
    cost: "Upon request",
    image: "img/slide-sochi.jpg"
  },
  {
    tabTitle: "ROSTOV-ON-DON PATRIOTIC",
    city: "Rostov-on-Don\nPatriotic",
    area: "93 m2",
    time: "3 months",
    cost: "Upon request",
    image: "img/slide-patriotic.jpg"
  }
];

// ЭЛЕМЕНТЫ DOM
const tabsContainer = document.getElementById("sliderTabs");
const dotsContainer = document.getElementById("sliderDots");

const cityEl = document.getElementById("slideCity");
const areaEl = document.getElementById("slideArea");
const timeEl = document.getElementById("slideTime");
const costEl = document.getElementById("slideCost");
const imageEl = document.getElementById("slideImage");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

// --- настройки авто-перелистывания ---
const AUTO_PLAY_DELAY = 5000; // мс
let autoPlayId = null;

function startAutoPlay() {
  stopAutoPlay();
  autoPlayId = setInterval(() => {
    nextSlide(false); // false — чтобы не сбрасывать таймер внутри nextSlide
  }, AUTO_PLAY_DELAY);
}

function stopAutoPlay() {
  if (autoPlayId !== null) {
    clearInterval(autoPlayId);
    autoPlayId = null;
  }
}

function resetAutoPlay() {
  startAutoPlay();
}

// ---------- ИНИЦИАЛИЗАЦИЯ УПРАВЛЕНИЯ ----------

function initControls() {
  slides.forEach((slide, index) => {
    // вкладка сверху
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "slider-tab";
    tab.textContent = slide.tabTitle;
    tab.dataset.index = index;
    tabsContainer.appendChild(tab);

    // точка
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider__dot";
    dot.dataset.index = index;
    dotsContainer.appendChild(dot);
  });

  // переключение по вкладкам
  tabsContainer.addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("slider-tab")) {
      const index = Number(target.dataset.index);
      goToSlide(index);
      resetAutoPlay();
    }
  });

  // переключение по точкам
  dotsContainer.addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("slider__dot")) {
      const index = Number(target.dataset.index);
      goToSlide(index);
      resetAutoPlay();
    }
  });

  // стрелки
  prevBtn.addEventListener("click", () => {
    nextOrPrev(-1);
  });

  nextBtn.addEventListener("click", () => {
    nextOrPrev(1);
  });
}

function nextOrPrev(direction) {
  if (direction === 1) {
    nextSlide();
  } else {
    prevSlide();
  }
  resetAutoPlay();
}

// переключение слайдов

function goToSlide(index) {
  const count = slides.length;

  // цикличность
  if (index < 0) {
    index = count - 1;
  } else if (index >= count) {
    index = 0;
  }
  currentIndex = index;

  const slide = slides[currentIndex];

  // обновление данных
  cityEl.textContent = slide.city;
  areaEl.textContent = slide.area;
  timeEl.textContent = slide.time;
  costEl.textContent = slide.cost;
  imageEl.src = slide.image;
  imageEl.alt = slide.tabTitle;

  // активная вкладка
  const tabs = tabsContainer.querySelectorAll(".slider-tab");
  tabs.forEach((tab, i) => {
    tab.classList.toggle("slider-tab--active", i === currentIndex);
  });

  // активная точка
  const dots = dotsContainer.querySelectorAll(".slider__dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("slider__dot--active", i === currentIndex);
  });
}

function nextSlide(reset = true) {
  goToSlide(currentIndex + 1);
  if (reset) resetAutoPlay();
}

function prevSlide(reset = true) {
  goToSlide(currentIndex - 1);
  if (reset) resetAutoPlay();
}

// Инициализация данных

initControls();
goToSlide(0);
startAutoPlay();
