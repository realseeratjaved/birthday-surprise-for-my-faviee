let step = 0;
let text = "";
let popped = 0;

const name = "PIYARI BATOOL 💖";

const messages = [
  "A BEAUTY was born today...",
  "22 years ago...",
  "And that BEAUTY is YOU 😍",
  `Happy Birthday ${name} 🎉`
];

const app = document.getElementById("app");

// Typing
function typeText(msg) {
  let i = 0;
  const interval = setInterval(() => {
    text = msg.slice(0, i);
    render();
    i++;
    if (i > msg.length) clearInterval(interval);
  }, 50);
}

// Music
function toggleMusic() {
  const m = document.getElementById("music");
  m.paused ? m.play() : m.pause();
}

// Gift
function openGift() {
  document.querySelector(".gift-box").classList.add("open");

  confetti();

  setTimeout(() => {
    step = 5;
    render();
  }, 1000);
}

// Balloons
function popBalloon() {
  popped++;
  confetti();
  render();
}

// Render
function render() {
  if (step < 4) {
    app.innerHTML = `
      <div class="card">
        <h2>${text}</h2>
        ${text.length === messages[step].length 
          ? `<button onclick="nextStep()">Next</button>` : ""}
      </div>
    `;
  }

  else if (step === 4) {
    app.innerHTML = `
      <div class="card">
        <h2>Open Gift 🎁</h2>
        <div class="gift-box" onclick="openGift()">
          <div class="lid"></div>
          <div class="box"></div>
        </div>
      </div>
    `;
  }

  else if (step === 5) {
    app.innerHTML = `
      <div class="card">
        <h2>Surprise 💖</h2>
        <button onclick="nextStep()">Continue</button>
      </div>
    `;
  }

  else if (step === 6) {
    let b = "";
    for (let i = 0; i < 5; i++) {
      b += `<span class="balloon" onclick="popBalloon()">
        ${popped > i ? "💥" : "🎈"}
      </span>`;
    }

    app.innerHTML = `
      <div class="card">
        <h2>Pop balloons 🎈</h2>
        ${b}
      </div>
    `;
  }
}

// Controls
function nextStep() {
  step++;
  start();
}

function start() {
  if (step < 4) {
    typeText(messages[step]);
  } else {
    render();
  }
}

start();