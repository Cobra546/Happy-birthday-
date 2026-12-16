// =========================
// SCREEN SWITCHER
// =========================
let quizCompleted = false;
let surveyCompleted = false;
let gameCompleted = false;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
}

// =========================
// PIN SYSTEM
// =========================
const CORRECT_PIN = "1102";
let enteredPin = "";

function updateDots() {
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById("dot" + i);
    if (dot) dot.style.background = i <= enteredPin.length ? "white" : "transparent";
  }
}

function enterPin(num) {
  if (enteredPin.length >= 4) return;
  enteredPin += num;
  updateDots();
  if (enteredPin.length === 4) checkPin();
}

function deletePin() {
  enteredPin = enteredPin.slice(0, -1);
  updateDots();
}

function clearPin() {
  enteredPin = "";
  updateDots();
}

function checkPin() {
  if (enteredPin === CORRECT_PIN) {
    setTimeout(() => {
      showScreen("storyScreen");
      startStory();
    }, 350);
    return;
  }

  const card = document.querySelector(".glass-card");
  if (card) card.classList.add("shake");
  if (navigator.vibrate) navigator.vibrate(180);
  setTimeout(() => card && card.classList.remove("shake"), 450);
  enteredPin = "";
  updateDots();
}

// =========================
// STORY
// =========================
const storyData = [
  { image: "Fashion Magazine in Mint Green Green Black and White Minimal Type-Driven St_20260601_200220_0000.png", text: "Blow The Candles ✨🕯️" },
  { image: "lv_0_20260601195641.png", text: "Cut The Cake 🎂" },
  { image: "lv_0_20260601194959.png", text: "One For You ❤️<br>And One For Me 🥰" }
];

let currentStory = 0;
let storyTimer;

function startStory() {
  currentStory = 0;
  loadStory();
}

function loadStory() {
  const image = document.getElementById("storyImage");
  const popup = document.getElementById("storyPopup");
  if (!image || !popup) return;

  clearTimeout(storyTimer);
  popup.style.display = "none";
  image.onerror = () => {
    popup.textContent = "A little birthday surprise ❤️ Tap to continue";
    popup.style.display = "block";
  };
  image.src = storyData[currentStory].image;

  storyTimer = setTimeout(() => {
    popup.innerHTML = storyData[currentStory].text;
    popup.style.display = "block";
  }, 900);
}

document.addEventListener("click", event => {
  const storyScreen = document.getElementById("storyScreen");
  if (!storyScreen || !storyScreen.classList.contains("active")) return;
  if (event.target.closest("button")) return;

  currentStory++;
  if (currentStory < storyData.length) loadStory();
  else startSlideshow();
});

// =========================
// SLIDESHOW
// =========================
const slides = [
  { type: "video", src: "VID_20260601_063646_653.mp4" },
  { type: "image", src: "Snapchat-1743314209.jpg" },
  { type: "video", src: "VID_20260601_064829_653.mp4" },
  { type: "image", src: "Snapchat-1667479255.jpg" },
  { type: "video", src: "VID_20260601_074532_975.mp4" },
  { type: "image", src: "Snapchat-1308820083.jpg" },
  { type: "video", src: "VID_20260601_074542_592.mp4" },
  { type: "image", src: "Snapchat-1094199920.jpg" },
  { type: "image", src: "Snapchat-1056806331.jpg" },
  { type: "video", src: "VID_20260601_074547_747.mp4" },
  { type: "image", src: "Snapchat-374458413.jpg" },
  { type: "image", src: "Snapchat-497018224.jpg" }
];

let currentSlide = 0;
let slideTimer = null;

function startSlideshow() {
  showScreen("slideshowScreen");
  currentSlide = 0;
  loadSlide();
}

function loadSlide() {
  const image = document.getElementById("slideImage");
  const video = document.getElementById("slideVideo");
  if (!image || !video) return;

  clearTimeout(slideTimer);
  video.onended = null;
  video.onerror = null;
  video.pause();
  video.removeAttribute("src");
  video.load();
  image.style.display = "none";
  video.style.display = "none";

  const item = slides[currentSlide];
  if (item.type === "image") {
    image.src = item.src;
    image.style.display = "block";
    image.classList.remove("slideAnim");
    void image.offsetWidth;
    image.classList.add("slideAnim");
    image.onerror = nextSlide;
    slideTimer = setTimeout(nextSlide, 2600);
    return;
  }

  video.src = item.src;
  video.style.display = "block";
  video.playsInline = true;
  video.onended = nextSlide;
  video.onerror = nextSlide;
  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // If autoplay is blocked, keep native controls available.
      video.controls = true;
    });
  }
  // Fallback so a stalled or unusually long clip cannot trap the visitor.
  slideTimer = setTimeout(nextSlide, 12000);
}

function nextSlide() {
  clearTimeout(slideTimer);
  const video = document.getElementById("slideVideo");
  if (video) {
    video.onended = null;
    video.pause();
  }
  currentSlide++;
  if (currentSlide < slides.length) loadSlide();
  else showScreen("giftScreen");
}

// =========================
// GIFTS
// =========================
function openGift(num) {
  showScreen("giftContentScreen");
  if (num === 1) startQuiz();
  if (num === 2) startSurvey();
  if (num === 3) startHeartGame();
}

function backToGifts() {
  showScreen("giftScreen");
}

// =========================
// QUIZ
// =========================
const quizQuestions = [
  { q: "The day when we see each other?? ❤️", options: ["11 February", "27 May", "8 April", "25 March"], answer: 2 },
  { q: "What is the time when I confess you?? ❤️", options: ["8:13", "7:50", "2:30", "8:17"], answer: 0 },
  { q: "What's the thing I quit for you?? ❤️", options: ["Smoking", "Fighting", "Using Abusing Language", "Talk With Other Girls"], answer: 0 }
];

let quizIndex = 0;
let quizScore = 0;

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  loadQuiz();
}

function loadQuiz() {
  const q = quizQuestions[quizIndex];
  let html = `<h2>${q.q}</h2>`;
  q.options.forEach((option, index) => {
    html += `<button onclick="answerQuiz(${index})" class="quizBtn">${option}</button>`;
  });
  document.getElementById("giftData").innerHTML = html;
}

function answerQuiz(index) {
  if (index === quizQuestions[quizIndex].answer) quizScore++;
  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    loadQuiz();
    return;
  }

  quizCompleted = true;
  document.querySelectorAll(".gift-box")[0].innerHTML = "✔️";
  document.getElementById("giftData").innerHTML =
    `<h2>Score: ${quizScore}/3 💜</h2><p>You know our story very well ❤️</p>`;
  checkAllGifts();
}

// =========================
// SURVEY
// =========================
const surveyQuestions = [
  "What's something you wish I would quit doing? 💜",
  "What's your favorite memory of us? ❤️",
  "What is the reason you continue this relationship, and why did you choose it? 💕",
  "What's one thing you want us to do together in the future? ✨",
  "Write a message for me 💌"
];

let surveyIndex = 0;
const surveyAnswers = [];

function startSurvey() {
  surveyIndex = 0;
  surveyAnswers.length = 0;
  loadSurvey();
}

function loadSurvey() {
  document.getElementById("giftData").innerHTML = `
    <h2>${surveyQuestions[surveyIndex]}</h2>
    <textarea id="surveyAnswer" rows="6" placeholder="Write your answer here..." style="width:100%;margin-top:15px;padding:10px;border-radius:10px;"></textarea>
    <button onclick="nextSurvey()">Next ➡️</button>`;
}

function nextSurvey() {
  const field = document.getElementById("surveyAnswer");
  surveyAnswers.push(field ? field.value.trim() : "");
  surveyIndex++;
  if (surveyIndex < surveyQuestions.length) {
    loadSurvey();
    return;
  }

  surveyCompleted = true;
  document.querySelectorAll(".gift-box")[1].innerHTML = "✔️";
  document.getElementById("giftData").innerHTML =
    "<h2>Thank You ❤️</h2><p>Your answers mean a lot 💜</p>";
  checkAllGifts();
}

// =========================
// HEART GAME
// =========================
let score = 0;
let gameTime = 20;
let gameInterval = null;
let spawnInterval = null;

function startHeartGame() {
  clearInterval(gameInterval);
  clearInterval(spawnInterval);
  score = 0;
  gameTime = 20;

  document.getElementById("giftData").innerHTML = `
    <h2>Catch Hearts ❤️</h2>
    <p>Score: <span id="score">0</span></p>
    <p>Time: <span id="time">20</span></p>
    <div id="gameArea" style="position:relative;height: min(350px, 45vh);min-height:220px;border:1px solid white;border-radius:14px;margin-top:10px;overflow:hidden;"></div>`;

  spawnItems();
  gameInterval = setInterval(() => {
    gameTime--;
    const timeNode = document.getElementById("time");
    if (timeNode) timeNode.innerText = gameTime;
    if (gameTime <= 0) {
      clearInterval(gameInterval);
      clearInterval(spawnInterval);
      finishGame();
    }
  }, 1000);
}

function spawnItems() {
  const gameArea = document.getElementById("gameArea");
  if (!gameArea) return;

  spawnInterval = setInterval(() => {
    const area = document.getElementById("gameArea");
    if (!area) {
      clearInterval(spawnInterval);
      return;
    }

    const item = document.createElement("button");
    const isBad = Math.random() < 0.25;
    item.type = "button";
    item.textContent = isBad ? "👺" : "❤️";
    item.setAttribute("aria-label", isBad ? "Avoid" : "Catch heart");
    item.style.cssText = `position:absolute;left:${Math.random() * 82}%;top:${Math.random() * 75}%;font-size:32px;background:transparent;border:0;cursor:pointer;`;
    item.onclick = () => {
      score = isBad ? Math.max(0, score - 2) : score + 1;
      const scoreNode = document.getElementById("score");
      if (scoreNode) scoreNode.innerText = score;
      item.remove();
    };
    area.appendChild(item);
    setTimeout(() => item.remove(), 1800);
  }, 650);
}

function finishGame() {
  let html = `<h2>Final Score: ${score} ❤️</h2>`;
  if (score >= 10) {
    gameCompleted = true;
    document.querySelectorAll(".gift-box")[2].innerHTML = "✔️";
    html += '<button onclick="showLetter()">Continue ➡️</button>';
    checkAllGifts();
  } else {
    html += '<p>You need at least 10 points.</p><button onclick="startHeartGame()">Play Again 🔄</button>';
  }
  document.getElementById("giftData").innerHTML = html;
}

// =========================
// LETTER
// =========================
const letterMessage = `
Happy Birthday & Happy Anniversary, Keenoo ❤️

We have finally completed one beautiful year together, and honestly, you are the reason why I believe in relationships.

This year has been full of memories, happiness, and moments that I will always cherish.

You are the prettiest girl in the entire universe. I truly think words aren't enough to describe your beauty.

But what makes you even more beautiful is your caring, loving, and kind nature.

The way you care for the people you love is something I admire every single day.

On your special day, I pray that this birthday becomes one of the happiest days of your life.

May all your wishes come true, may success always find its way to you, and may you achieve everything you dream of.

And yes 😄, I also hope you gain the superpower to control your anger a little better.

There are so many things I love about you, but if I had to choose one thing, it would be the way you care for me.

Your care, your support, and your presence mean more to me than I can ever put into words.

Thank you for being part of my life, for staying by my side, and for making this year so special.

No matter what happens, the memories we've created together will always have a special place in my heart.

Happy Birthday once again, my Keenoo. ❤️🎂✨

With Love,
Usman 💜
`;

let typingTimer = null;

function showLetter() {
  showScreen("letterScreen");
  startTypewriter();
}

function startTypewriter() {
  const target = document.getElementById("letterText");
  if (!target) return;
  clearInterval(typingTimer);
  target.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    if (i >= letterMessage.length) {
      clearInterval(typingTimer);
      return;
    }
    target.textContent += letterMessage.charAt(i++);
    target.scrollTop = target.scrollHeight;
  }, 22);
}

function goNextPage() {
  window.location.href = "https://cobra546.github.io/Book/";
}

// =========================
// COMPLETION
// =========================
function checkAllGifts() {
  if (quizCompleted && surveyCompleted && gameCompleted) {
    const continueBtn = document.getElementById("continueBtn");
    if (continueBtn) continueBtn.style.display = "block";
  }
}

// =========================
// PRELOAD MEDIA BEFORE OPENING
// =========================
function preloadImage(src) {
  return new Promise(resolve => {
    const img = new Image();
    const finish = () => resolve();
    img.onload = async () => {
      try { if (img.decode) await img.decode(); } catch (_) {}
      finish();
    };
    img.onerror = finish; // A missing file must not trap the visitor on the loader.
    img.src = src;
    if (img.complete) finish();
  });
}

function preloadVideoMetadata(src) {
  return new Promise(resolve => {
    const video = document.createElement("video");
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      video.removeAttribute("src");
      video.load();
      resolve();
    };
    video.preload = "metadata";
    video.onloadedmetadata = finish;
    video.onerror = finish;
    video.src = src;
    video.load();
    // Continue even on a very slow connection or an unavailable video.
    setTimeout(finish, 10000);
  });
}

async function prepareWebsiteMedia() {
  const loadingScreen = document.getElementById("loadingScreen");
  const progress = document.getElementById("loadingProgress");
  const percent = document.getElementById("loadingPercent");
  const message = document.getElementById("loadingMessage");

  const imageSources = [...new Set([
    ...storyData.map(item => item.image),
    ...slides.filter(item => item.type === "image").map(item => item.src)
  ])];
  const videoSources = [...new Set(
    slides.filter(item => item.type === "video").map(item => item.src)
  )];
  const tasks = [
    ...imageSources.map(src => () => preloadImage(src)),
    ...videoSources.map(src => () => preloadVideoMetadata(src))
  ];

  let completed = 0;
  const updateProgress = () => {
    const value = tasks.length ? Math.round(completed / tasks.length * 100) : 100;
    if (progress) progress.style.width = value + "%";
    if (percent) percent.textContent = value + "%";
    if (message) message.textContent = value === 100
      ? "Your surprise is ready!"
      : "Loading your memories...";
  };

  updateProgress();
  await Promise.all(tasks.map(async task => {
    try { await task(); } catch (_) {}
    completed++;
    updateProgress();
  }));

  // Keep the finished state visible briefly so the transition feels intentional.
  setTimeout(() => {
    showScreen("pinScreen");
    document.body.classList.remove("is-loading");
    if (loadingScreen) loadingScreen.classList.add("is-hidden");
    setTimeout(() => loadingScreen && loadingScreen.remove(), 500);
  }, 450);
}

window.addEventListener("load", prepareWebsiteMedia);
