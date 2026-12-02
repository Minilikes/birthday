const gifts = [
  {
    title: "A little movie for you",
    kicker: "GIFT NO. 01",
    kind: "video",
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
const surpriseTitle = document.querySelector("#surprise-title");
const surpriseFooter = document.querySelector("#surprise-footer");
const celebrationCharms = document.querySelector(".celebration-charms");
const surpriseVideo = document.querySelector("#surprise-video");
const surpriseImage = document.querySelector("#surprise-image");
const surpriseBackdrop = document.querySelector("#surprise-backdrop");
const surpriseAudio = document.querySelector("#surprise-audio");
const surpriseClose = document.querySelector("#surprise-close");

let currentGift = -1;
let birthdaySong;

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
  surpriseVideo.pause();
  if (birthdaySong && gift.kind !== "image") birthdaySong.pause();

  surpriseOverlay.hidden = true;
  document.body.classList.remove("has-surprise-open");
  welcomeNote.hidden = true;
  progress.hidden = false;
  pageMessage.textContent = "A few little things, picked just for you.";
  giftContent.hidden = false;
  giftKicker.textContent = gift.kicker;
  giftTitle.textContent = gift.title;
  giftTitle.hidden = gift.kind === "video";
  giftContent.querySelector(".content-heading").hidden = gift.kind === "video";
  mediaFrame.classList.remove("video-preview-frame");
  letterPaper.hidden = gift.kind !== "letter";
  animateGift(giftButtons[index]);

  if (gift.kind === "video") {
    mediaFrame.replaceChildren();
    openBirthdayVideo();
  } else if (gift.kind === "letter") {
    const photo = document.createElement("img");
    photo.className = "letter-photo";
    photo.src = "assets/letter-photo.jpg";
    photo.alt = "Shruti and Mini smiling together";
    mediaFrame.replaceChildren(photo);
    letterText.textContent = birthdayLetter;
  } else {
    mediaFrame.replaceChildren();
    openBirthdayPhoto();
  }

  updateProgress();
  updateGiftButtons();
}

function openBirthdayVideo() {
  document.querySelector(".surprise-fallback")?.remove();
  celebrationCharms.hidden = true;
  surpriseVideo.className = "surprise-video";
  surpriseTitle.hidden = true;
  surpriseFooter.hidden = true;
  surpriseClose.setAttribute("aria-label", "Close birthday video");
  surpriseBackdrop.hidden = true;
  surpriseImage.hidden = true;
  surpriseVideo.hidden = false;
  surpriseVideo.src = "assets/birthday-video.mp4";
  surpriseAudio.hidden = true;
  surpriseVideo.addEventListener(
    "error",
    () => {
      surpriseVideo.hidden = true;
      const placeholder = document.createElement("p");
      placeholder.className = "surprise-fallback";
      placeholder.textContent = "Your birthday video will be here soon. Happy birthday, Shruti Didi!";
      document.querySelector(".surprise-content").insertBefore(placeholder, surpriseAudio);
    },
    { once: true },
  );
  surpriseOverlay.hidden = false;
  document.body.classList.add("has-surprise-open");
  surpriseClose.focus();
  surpriseVideo.play().catch(() => {
    // The full-screen video controls stay available if autoplay is blocked.
  });
}

function openBirthdayPhoto() {
  document.querySelector(".surprise-fallback")?.remove();
  celebrationCharms.hidden = false;
  surpriseTitle.hidden = false;
  surpriseTitle.textContent = "Happy Birthday, Shruti Didi!";
  surpriseFooter.hidden = false;
  surpriseClose.setAttribute("aria-label", "Close birthday photo");
  surpriseVideo.pause();
  surpriseVideo.hidden = true;
  surpriseImage.hidden = false;
  surpriseImage.src = "assets/birthday-photo.jpg";
  surpriseBackdrop.src = "assets/birthday-photo.jpg";
  surpriseBackdrop.hidden = false;
  surpriseAudio.hidden = false;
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
    birthdaySong = new Audio("assets/birthday-song.m4a");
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
  surpriseVideo.pause();
  if (currentGift === 0) {
    surpriseVideo.hidden = true;
    mediaFrame.classList.remove("video-preview-frame");
    mediaFrame.replaceChildren();
  }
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

updateGiftButtons();
