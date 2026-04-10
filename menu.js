const registerServiceWorker = async () => {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js");
    } catch (error) {}
  }
};

registerServiceWorker();
let deferredPrompt;
const installBanner = document.getElementById("install-banner");
const installBtn = document.getElementById("install-btn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();

  deferredPrompt = e;

  if (installBanner) {
    installBanner.style.setProperty("display", "block", "important");
    console.log("Event ditangkap! Tombol sekarang ditampilkan.");
  }
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    try {
      deferredPrompt.prompt();

      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User memilih: ${outcome}`);

      deferredPrompt = null;
      if (installBanner) installBanner.style.display = "none";
    } catch (error) {
      console.error("Gagal memicu instalasi:", error);
    }
  });
}

const gameSection = document.getElementById("gameSection");

const menuSection = document.getElementById("menuSection");
const inputUsername = document.getElementById("inputUsername");
const inputLevel = document.getElementById("inputLevel");

const instructionSection = document.getElementById("instructionSection");
const btnStart = document.getElementById("btnStart");
const btnInstruction = document.getElementById("btnInstruction");
const cancelInstruction = document.getElementById("cancelInstruction");

const pauseSection = document.getElementById("pauseSection");
const gameoverSection = document.getElementById("gameoverSection");
const btnResumeGame = document.getElementById("btnResumeGame");
const usernameFinal = document.getElementById("usernameFinal");
const timeFinal = document.getElementById("timeFinal");
const scoreFinal = document.getElementById("scoreFinal");
const btnSaveScore = document.getElementById("btnSaveScore");
const btnRestart = document.getElementById("btnRestart");

const contentLeaderboard = document.getElementById("contentLeaderboard");

const detailSection = document.getElementById("detailSection");
const usernameDetail = document.getElementById("usernameDetail");
const timeDetail = document.getElementById("timeDetail");
const scoreDetail = document.getElementById("scoreDetail");
const closeDetail = document.getElementById("closeDetail");

function showDetail(username, time, score) {
  detailSection.classList.remove("hidden");
  usernameDetail.textContent = username;
  timeDetail.textContent = time;
  scoreDetail.textContent = score;
}

closeDetail.addEventListener("click", (e) => {
  [detailSection.classList.add("hidden")];
});

function renderLeaderboard() {
  const data = JSON.parse(localStorage.getItem("leaderboardPvz")) || [];
  contentLeaderboard.innerHTML = ``;
  data.forEach((d) => {
    console.log(d);
    contentLeaderboard.innerHTML += `   <div class="card">
       <div>
         <h4>${d.name}</h4>
        <p>score: ${d.score}</p>
       </div>
          <div>
        <button class="btn-primary" onclick="showDetail('${d.name}', '${d.time}', '${d.score}')">Detail</button>
    </div>
       
    </div>`;
  });
}

btnInstruction.addEventListener("click", (e) => {
  instructionSection.classList.remove("hidden");
});
cancelInstruction.addEventListener("click", (e) => {
  instructionSection.classList.add("hidden");
});

inputUsername.addEventListener("input", (e) => {
  if (inputUsername.value.trim() !== "") {
    btnStart.removeAttribute("disabled");
  } else {
    btnStart.setAttribute("disabled", true);
  }
});

let game;

btnStart.addEventListener("click", (e) => {
  gameSection.classList.remove("hidden");
  menuSection.classList.add("hidden");
  renderLeaderboard();
  game = new Game(inputLevel.value, inputUsername.value);
  game.start();
});

countdownInterval = null;
countdownValue = null;

countdownInterval = setInterval(() => {}, 3000);
