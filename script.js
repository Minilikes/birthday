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
const giftContent = document.querySelector("#gift-content");
const giftKicker = document.querySelector("#gift-kicker");
const giftTitle = document.querySelector("#gift-title");
const mediaFrame = document.querySelector("#media-frame");
const letterPaper = document.querySelector("#letter-paper");
const letterText = document.querySelector("#letter-text");
const progress = document.querySelector("#progress");
const pageMessage = document.querySelector("#page-message");
const giftButtons = [...document.querySelectorAll(".gift")];
const surpriseOverlay = document.querySelector("#surprise-overlay");
const surpriseImage = document.querySelector("#surprise-image");
const surpriseBackdrop = document.querySelector("#surprise-backdrop");
const surpriseAudio = document.querySelector("#surprise-audio");
const surpriseClose = document.querySelector("#surprise-close");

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

function updateGiftButtons() {
  giftButtons.forEach((button, index) => {
    button.disabled = index > currentGift + 1;
    button.classList.toggle("is-active", index === currentGift);
    button.classList.toggle("is-opened", index < currentGift);
  });
}

function animateGift(button) {
  button.classList.remove("is-opening", "is-opened");
  void button.offsetWidth;
  button.classList.add("is-opening");
  window.setTimeout(() => {
    button.classList.remove("is-opening");
    button.classList.add("is-opened");
  }, 720);
}

function openGift(index) {
  if (index > currentGift + 1) return;

  currentGift = index;
  const gift = gifts[index];
  const previousVideo = mediaFrame.querySelector("video");
  if (previousVideo) previousVideo.pause();

  surpriseOverlay.hidden = true;
  document.body.classList.remove("has-surprise-open");
  welcomeNote.hidden = true;
  progress.hidden = false;
  pageMessage.textContent = "A few little things, picked just for you.";
  giftContent.hidden = false;
  giftKicker.textContent = gift.kicker;
  giftTitle.textContent = gift.title;
  letterPaper.hidden = gift.kind !== "letter";
  animateGift(giftButtons[index]);

  if (gift.kind === "video") {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.src = "assets/birthday-video.mp4";
    video.setAttribute("aria-label", "Your birthday video");
    video.addEventListener(
      "error",
      () => showMediaPlaceholder(gift.icon, gift.placeholder),
      { once: true },
    );
    mediaFrame.replaceChildren(video);
    video.play().catch(() => {
      // The video controls remain available if the browser blocks autoplay.
    });
  } else if (gift.kind === "letter") {
    mediaFrame.replaceChildren();
    letterText.textContent = birthdayLetter;
  } else {
    mediaFrame.replaceChildren();
    openBirthdayPhoto();
  }

  updateProgress();
  updateGiftButtons();
}

function openBirthdayPhoto() {
  document.querySelector(".surprise-fallback")?.remove();
  surpriseImage.hidden = false;
  surpriseImage.src = "assets/birthday-photo.jpg";
  surpriseBackdrop.src = "assets/birthday-photo.jpg";
  surpriseImage.addEventListener(
    "error",
    () => {
      surpriseImage.hidden = true;
      const placeholder = document.createElement("p");
      placeholder.className = "surprise-fallback";
      placeholder.textContent =
        "Your birthday photo will be here soon. Happy birthday, Shruti Didi!";
      document.querySelector(".surprise-content").insertBefore(placeholder, surpriseAudio);
    },
    { once: true },
  );
  surpriseOverlay.hidden = false;
  document.body.classList.add("has-surprise-open");
  surpriseClose.focus();
  startBirthdaySong();
}

function startBirthdaySong() {
  if (!birthdaySong) {
    birthdaySong = new Audio("assets/birthday-song.wav");
    birthdaySong.loop = true;
    birthdaySong.controls = true;
    birthdaySong.setAttribute("aria-label", "Birthday song playback controls");
    surpriseAudio.replaceChildren(birthdaySong);
  }

  birthdaySong.play().catch(() => {
    if (surpriseAudio.querySelector(".audio-controls")) return;
    const audioControls = document.createElement("div");
    audioControls.className = "audio-controls";
    const note = document.createElement("span");
    note.textContent = "Tap play to start the birthday song";
    const playButton = document.createElement("button");
    playButton.type = "button";
    playButton.textContent = "Play birthday song";
    playButton.addEventListener("click", () => birthdaySong.play());
    audioControls.append(note, playButton);
    surpriseAudio.append(audioControls);
  });
}

function closeSurprise() {
  surpriseOverlay.hidden = true;
  document.body.classList.remove("has-surprise-open");
  giftButtons[currentGift].focus();
}

giftButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openGift(Number(button.dataset.gift) - 1);
  });
});

surpriseClose.addEventListener("click", closeSurprise);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !surpriseOverlay.hidden) {
    closeSurprise();
  }
});

showMediaPlaceholder(gifts[0].icon, gifts[0].placeholder);
updateGiftButtons();
