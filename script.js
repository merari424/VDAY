// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);
const screens = {
  ask: $("screen-ask"),
  love: $("screen-love"),
  game: $("screen-game"),
};
function showScreen(which){
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[which].classList.add("active");
}

// ---------- Floating hearts background ----------
const heartsLayer = $("hearts-layer");
function spawnFloatingHeart(){
  const h = document.createElement("div");
  h.className = "float-heart";
  h.textContent = ["💗","💖","💘","💝","💕"][Math.floor(Math.random()*5)];
  const left = Math.random() * 100;
  const dur = 4 + Math.random() * 4; // 4-8s
  const size = 14 + Math.random() * 18; // 14-32px
  const drift = (Math.random() * 160 - 80).toFixed(0) + "px";

  h.style.left = left + "vw";
  h.style.fontSize = size + "px";
  h.style.animationDuration = dur + "s";
  h.style.setProperty("--drift", drift);

  heartsLayer.appendChild(h);
  setTimeout(() => h.remove(), dur * 1000);
}
setInterval(spawnFloatingHeart, 450);

// ---------- Screen 1: Funny prompt ----------
const yesBtn = $("yesBtn");
const noBtn = $("noBtn");
const teaseText = $("teaseText");
const askButtons = $("ask-buttons");

let noCount = 0;
const teases = [
  "wrong button buddy",
  "hey",
  "stop that",
  "bro hates me fr ",
  "say yes to ur wife!!!",
];

function moveNoButton(){
  // keep it inside the card area
  const rect = askButtons.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = rect.width - btnRect.width;
  const maxY = 80; // small vertical wiggle
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", () => {
  noCount++;
  teaseText.textContent = teases[Math.min(noCount - 1, teases.length - 1)];
  moveNoButton();

  // Make "Yes" button grow a little each time
  const scale = 1 + Math.min(noCount * 0.08, 0.6);
  yesBtn.style.transform = `scale(${scale})`;
});

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  noCount++;
  moveNoButton();
});

// When YES is clicked
yesBtn.addEventListener("click", () => {
  showScreen("love");
});

// ---------- Screen 2: Cute message ----------
$("toGameBtn").addEventListener("click", () => {
  showScreen("game");
});

// Optional: personalize text quickly by editing these:
const PERSONAL = {
  loveMessage: `I love you so much (THE MOSTEST HAHA I WIN 😛).
Thank you for being my best friend, my safe place, and my favorite person. Thank you for being the best husband in the world and for all the hard work you put into everything you do. I see how much effort you put into taking care of us and building our future, and I want you to know how deeply I appreciate you. I'm so proud of you, my sweet boy.

Even on the days when life feels busy, stressful, or overwhelming, being with you always reminds me that everything is going to be okay. You make my life feel lighter, happier, and full of love in ways I never imagined before.

I know we can’t be together today for Valentine’s Day, but this is only one small day compared to the lifetime we get to spend loving each other.

I truly feel so lucky that I get to call you my husband, my partner, and my forever person. I love you more than words can ever fully explain, and I will always be cheering you on in everything you do.

I can’t wait to spend forever with you, my handsome husband :DDD
virtual besitos 💋`,
  finalTitle: "Your Surprise <3",
  finalText: "You just unlocked a coupon for: one million kisses + a free massage (sorry, it’s all I can afford 😔). *Redeemable immediately*"
};

$("loveMessage").textContent = PERSONAL.loveMessage;
$("finalTitle").textContent = PERSONAL.finalTitle;
$("finalText").textContent = PERSONAL.finalText;

// ---------- Screen 3: Mini-game ----------
const gameArea = $("gameArea");
const scoreEl = $("score");
const timeEl = $("time");
const statusEl = $("gameStatus");
const startBtn = $("startGameBtn");
const restartBtn = $("restartGameBtn");

const modal = $("modal");
$("closeModalBtn").addEventListener("click", () => {
  modal.classList.add("hidden");
});

// 💘 CHANGE GOAL HERE
const HEART_GOAL = 5;

let score = 0;
let timeLeft = 15;
let timer = null;
let spawner = null;
let running = false;

// ---------- Reset ----------
function resetGame(){
  score = 0;
  timeLeft = 15;
  running = false;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  statusEl.textContent = "";
  startBtn.disabled = false;
  restartBtn.disabled = true;
  clearInterval(timer);
  clearInterval(spawner);
  gameArea.innerHTML = "";
}

// ---------- Spawn hearts ----------
function spawnGameHeart(){
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = ["💘","💖","💗","💕","💝"][Math.floor(Math.random() * 5)];

  const areaRect = gameArea.getBoundingClientRect();
  const x = Math.random() * (areaRect.width - 34);
  const y = Math.random() * (areaRect.height - 34);

  heart.style.left = x + "px";
  heart.style.top = y + "px";

  heart.addEventListener("click", () => {
    if (!running) return;

    score++;
    scoreEl.textContent = score;
    heart.remove();

    if (score >= HEART_GOAL) {
      winGame();
    }
  });

  gameArea.appendChild(heart);

  // auto-remove heart
  setTimeout(() => heart.remove(), 900);
}

// ---------- CONFETTI ----------
function confettiBurst(){
  for(let i = 0; i < 40; i++){
    const confetti = document.createElement("div");
    confetti.textContent = ["💖","✨","💘","💕"][Math.floor(Math.random() * 4)];
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-20px";
    confetti.style.fontSize = "20px";
    confetti.style.pointerEvents = "none";
    confetti.style.animation = "confettiFall 1.5s ease-out forwards";

    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 1500);
  }
}

// ---------- Win / Lose ----------
function winGame(){
  running = false;
  clearInterval(timer);
  clearInterval(spawner);
  statusEl.textContent = "YOU DID IT <3";
  confettiBurst();
  modal.classList.remove("hidden");
  restartBtn.disabled = false;
}

function loseGame(){
  running = false;
  clearInterval(timer);
  clearInterval(spawner);
  statusEl.textContent = "time’s up :( restart and lock in bud";
  restartBtn.disabled = false;
}

// ---------- Start ----------
startBtn.addEventListener("click", () => {
  if (running) return;
  running = true;
  startBtn.disabled = true;
  restartBtn.disabled = true;

  spawner = setInterval(spawnGameHeart, 260);

  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0){
      loseGame();
    }
  }, 1000);
});

restartBtn.addEventListener("click", resetGame);

// ---------- Confetti animation ----------
const style = document.createElement("style");
style.innerHTML = `
@keyframes confettiFall {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(120vh) rotate(360deg); opacity: 0; }
}`;
document.head.appendChild(style);

// Initialize
resetGame();
