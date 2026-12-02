const gifts = [
  {
    title: "A little movie for you",
    kicker: "GIFT NO. 01",
    kind: "video",
    placeholder: "Add your video as <strong>assets/birthday-video.mp4</strong>",
    icon: "▶",
  },
  {
    title: "A note from my heart",
    kicker: "GIFT NO. 02",
    kind: "letter",
  },
  {
    title: "One last little surprise",
    kicker: "GIFT NO. 03",
    kind: "image",
    placeholder:
      "Add your photo as <strong>assets/birthday-photo.jpg</strong><br />The happy birthday song is included.",
    icon: "♡",
  },
];

const birthdayLetter = `I wish you a very happy birthday, Shruti Didi. I hope you have a great year and the best future. Bhagwan aapko bahut ameer banaye thankyou for always being there for me love you 💋💋💋💋`;

const welcomeNote = document.querySelector("#welcome-note");
const giftArea = document.querySelector("#gift-area");
const giftContent = document.querySelector("#gift-content");
const giftKicker = document.querySelector("#gift-kicker");
const giftTitle = document.querySelector("#gift-title");
const mediaFrame = document.querySelector("#media-frame");
const letterPaper = document.querySelector("#letter-paper");
const letterText = document.querySelector("#letter-text");
const actionButton = document.querySelector("#action-button");
const tapHint = document.querySelector("#tap-hint");
const progress = document.querySelector("#progress");
const pageMessage = document.querySelector("#page-message");

let currentGift = -1;
let birthdaySong;

function showMediaPlaceholder(icon, message) {
  const placeholder = document.createElement("div");
  placeholder.className = "media-placeholder";
  placeholder.innerHTML = `<span class="placeholder-icon" aria-hidden="true">${icon}</span>${message}`;
  mediaFrame.replaceChildren(placeholder);
}

function updateProgress() {
  document.querySelectorAll(".progress-step").forEach((step) => {
    const stepNumber = Number(step.dataset.step);
    step.classList.toggle("is-current", stepNumber === currentGift + 1);
    step.classList.toggle("is-complete", stepNumber < currentGift + 1);
  });
}

function openGift(index) {
  currentGift = index;
  const gift = gifts[index];

  if (index === 0) {
    welcomeNote.hidden = true;
    giftArea.hidden = false;
    progress.hidden = false;
    pageMessage.textContent = "Your first little surprise is ready.";
  } else {
    const previousVideo = mediaFrame.querySelector("video");
    if (previousVideo) previousVideo.pause();
    giftContent.hidden = false;
    pageMessage.textContent = "A few little things, picked just for you.";
  }

  document.querySelectorAll(".gift").forEach((box, boxIndex) => {
    box.classList.toggle("is-active", boxIndex === index);
    box.classList.toggle("is-opened", boxIndex < index);
  });

  giftContent.hidden = false;
  giftKicker.textContent = gift.kicker;
  giftTitle.textContent = gift.title;
  letterPaper.hidden = gift.kind !== "letter";

  if (gift.kind === "video") {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.src = "assets/birthday-video.mp4";
    video.setAttribute("aria-label", "Your birthday video");
    video.addEventListener("error", () => {
      showMediaPlaceholder(gift.icon, gift.placeholder);
    }, { once: true });
    mediaFrame.replaceChildren(video);
    video.play().catch(() => {
      // The video controls remain available if the browser blocks autoplay.
    });
  } else if (gift.kind === "letter") {
    mediaFrame.replaceChildren();
    letterText.textContent = birthdayLetter;
  } else {
    const image = document.createElement("img");
    image.src = "assets/birthday-photo.jpg";
    image.alt = "A birthday photo surprise";
    image.addEventListener("error", () => {
      showMediaPlaceholder(gift.icon, gift.placeholder);
    }, { once: true });
    mediaFrame.replaceChildren(image);
    startBirthdaySong();
  }

  updateProgress();
  updateButton();
}

function startBirthdaySong() {
  if (!birthdaySong) {
    birthdaySong = new Audio("assets/birthday-song.wav");
    birthdaySong.loop = true;
    birthdaySong.controls = true;
    birthdaySong.setAttribute("aria-label", "Birthday song playback controls");
    mediaFrame.append(birthdaySong);
  }

  birthdaySong.play().catch(() => {
    const audioControls = document.createElement("div");
    audioControls.className = "audio-controls";
    const note = document.createElement("span");
    note.textContent = "Tap play to start the birthday song";
    const playButton = document.createElement("button");
    playButton.type = "button";
    playButton.textContent = "Play birthday song";
    playButton.addEventListener("click", () => birthdaySong.play());
    audioControls.append(note, playButton);
    mediaFrame.append(audioControls);
  });
}

function updateButton() {
  if (currentGift < 0) {
    actionButton.innerHTML = 'Open your first gift <span aria-hidden="true">↗</span>';
    tapHint.textContent = "tap the button to begin your surprises";
  } else if (currentGift < gifts.length - 1) {
    actionButton.innerHTML = `Open gift ${currentGift + 2} <span aria-hidden="true">↗</span>`;
    tapHint.textContent = "when you're ready, tap to open the next gift";
  } else {
    actionButton.innerHTML = 'Play the birthday song again <span aria-hidden="true">♪</span>';
    tapHint.textContent = "the best part of today is celebrating you";
  }
}

actionButton.addEventListener("click", () => {
  if (currentGift < gifts.length - 1) {
    openGift(currentGift + 1);
  } else if (birthdaySong) {
    birthdaySong.currentTime = 0;
    birthdaySong.play();
  }
});

showMediaPlaceholder(gifts[0].icon, gifts[0].placeholder);
updateButton();
