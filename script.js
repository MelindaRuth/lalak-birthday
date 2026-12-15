"use strict";

const CONFIG = {
  friendName: "Lalak",
  heroName: "Lalakkk",
  creatorName: "Mell",
  watermarkName: "Mel",
  year: "2026",
  coverPhotoIndex: 3,
  photos: [
    { path: "assets/lalak 1.jpeg", alt: "Foto Lalak dan Mell, arsip foto 1" },
    { path: "assets/lalak 2.jpeg", alt: "Foto Lalak dan Mell, arsip foto 2" },
    { path: "assets/lalak 3.jpeg", alt: "Foto Lalak dan Mell, arsip foto 3" },
    { path: "assets/lalak 4.jpeg", alt: "Foto Lalak dan Mell, arsip foto 4" },
    { path: "assets/lalak 5.jpeg", alt: "Foto Lalak dan Mell, arsip foto 5" },
    { path: "assets/lalak 6.jpeg", alt: "Foto Lalak dan Mell, arsip foto 6" },
    { path: "assets/lalak 7.jpeg", alt: "Foto Lalak dan Mell, arsip foto 7" },
    { path: "assets/lalak 8.jpeg", alt: "Foto Lalak dan Mell, arsip foto 8" },
    { path: "assets/lalak 9.jpeg", alt: "Foto Lalak dan Mell, arsip foto 9" },
    { path: "assets/lalak 10.jpeg", alt: "Foto Lalak dan Mell, arsip foto 10" },
    { path: "assets/lalak 11.jpeg", alt: "Foto Lalak dan Mell, arsip foto 11" },
    { path: "assets/lalak 12.jpeg", alt: "Foto Lalak dan Mell, arsip foto 12" },
    { path: "assets/lalak 13.jpeg", alt: "Foto Lalak dan Mell, arsip foto 13" },
    { path: "assets/lalak 14.jpeg", alt: "Foto Lalak dan Mell, arsip foto 14" },
    { path: "assets/lalak 15.jpeg", alt: "Foto Lalak dan Mell, arsip foto 15" },
    { path: "assets/lalak 16.jpeg", alt: "Foto Lalak dan Mell, arsip foto 16" },
    { path: "assets/lalak 17.jpeg", alt: "Foto Lalak dan Mell, arsip foto 17" }
  ],
  memories: {
    sma1: {
      label: "CHAPTER ONE",
      copy: "Di sini kita mulai temenan. Lucu ya, waktu itu aku belum tahu kamu bakal jadi orang yang masih aku kirimin cerita random sampai sekarang."
    },
    sma: {
      label: "THE SCHOOL DAYS",
      copy: "Kalau bisa balik sebentar, aku pengin lihat reaksi kita pas dikasih tahu kalau nanti kita masih temenan sampai kuliah."
    },
    college: {
      label: "RIGHT HERE, RIGHT NOW",
      copy: "Sekarang udah semester 5 aja. I’m really glad I still get to say, ‘Eh, aku mau cerita,’ to you."
    }
  }
};
document.title = `Happy 21st, ${CONFIG.heroName}! — from ${CONFIG.creatorName}`;

document.querySelectorAll("[data-config]").forEach((element) => {
  const key = element.dataset.config;
  if (Object.prototype.hasOwnProperty.call(CONFIG, key)) {
    element.textContent = CONFIG[key];
  }
});

const gallery = document.getElementById("photo-gallery");
let displayedPhotos = 0;
CONFIG.photos.forEach((photo, index) => {
  if (!photo.path) return;
  const figure = document.createElement("figure");
  figure.className = "archive-photo";
  const image = document.createElement("img");
  image.src = photo.path;
  image.alt = photo.alt;
  image.addEventListener("load", () => {
    displayedPhotos += 1;
    document.getElementById("photo-count").textContent = String(displayedPhotos);
  }, { once: true });
  image.addEventListener("error", () => figure.remove(), { once: true });
  const caption = document.createElement("figcaption");
  caption.textContent = `PHOTO ${String(index + 1).padStart(2, "0")}`;
  figure.append(image, caption);
  gallery.append(figure);
});

const cover = document.querySelector("[data-photo-index]");
const coverPhoto = CONFIG.photos[CONFIG.coverPhotoIndex];
if (coverPhoto && coverPhoto.path) {
  cover.src = coverPhoto.path;
  cover.alt = coverPhoto.alt;
  cover.hidden = false;
  cover.addEventListener("load", () => {
    cover.parentElement.querySelector(".photo-placeholder").hidden = true;
  }, { once: true });
  cover.addEventListener("error", () => {
    cover.hidden = true;
  }, { once: true });
}

const surpriseDialog = document.getElementById("surprise-dialog");
const openSurprise = document.getElementById("open-surprise");
const surprisePhoto = document.querySelector("[data-surprise-photo-index]");
const surprisePhotoConfig = CONFIG.photos[0];
if (surprisePhotoConfig && surprisePhotoConfig.path) {
  surprisePhoto.src = surprisePhotoConfig.path;
  surprisePhoto.alt = surprisePhotoConfig.alt;
  surprisePhoto.hidden = false;
  surprisePhoto.addEventListener("load", () => {
    surprisePhoto.parentElement.querySelector(".photo-placeholder").hidden = true;
  }, { once: true });
  surprisePhoto.addEventListener("error", () => {
    surprisePhoto.hidden = true;
  }, { once: true });
}
openSurprise.addEventListener("click", () => surpriseDialog.showModal());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && surpriseDialog.open) surpriseDialog.close();
});
document.getElementById("continue-surprise").addEventListener("click", () => {
  surpriseDialog.close();
  const memoriesHeading = document.getElementById("memories-title");
  window.requestAnimationFrame(() => {
    memoriesHeading.focus({ preventScroll: true });
    memoriesHeading.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
});

const tabs = Array.from(document.querySelectorAll(".memory-tab"));
const panel = document.getElementById("memory-panel");
const overline = document.getElementById("memory-overline");
const memoryCopy = document.getElementById("memory-copy");

function selectMemory(tab, moveFocus) {
  const memory = CONFIG.memories[tab.dataset.memory];
  if (!memory) return;
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", tab.id);
  overline.textContent = memory.label;
  memoryCopy.textContent = memory.copy;
  if (moveFocus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectMemory(tab, false));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    selectMemory(tabs[nextIndex], true);
  });
});
selectMemory(tabs[0], false);

const blowButton = document.getElementById("blow-button");
const flame = document.getElementById("flame");
const wishMessage = document.getElementById("wish-message");
const confetti = document.getElementById("confetti");
let confettiTimer;

blowButton.addEventListener("click", () => {
  flame.classList.add("is-out");
  wishMessage.hidden = false;
  blowButton.disabled = true;
  blowButton.textContent = "Wish sent ♡";
  confetti.replaceChildren();
  window.clearTimeout(confettiTimer);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion) {
    for (let index = 0; index < 24; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.setProperty("--drift", `${Math.round(Math.random() * 260 - 130)}px`);
      piece.style.setProperty("--fall", `${Math.round(100 + Math.random() * 150)}px`);
      piece.style.setProperty("--spin", `${Math.round(Math.random() * 700 - 350)}deg`);
      piece.style.animationDelay = `${Math.random() * 120}ms`;
      confetti.append(piece);
    }
    confettiTimer = window.setTimeout(() => confetti.replaceChildren(), 1700);
  }
});

const letterButton = document.getElementById("letter-button");
const letterContent = document.getElementById("letter-content");
const letterPaper = document.getElementById("letter-paper");

letterButton.addEventListener("click", () => {
  const isOpen = letterButton.getAttribute("aria-expanded") === "true";
  letterButton.setAttribute("aria-expanded", String(!isOpen));
  letterContent.hidden = isOpen;
  letterPaper.classList.toggle("is-open", !isOpen);
  letterButton.innerHTML = isOpen
    ? 'Buka suratnya <span aria-hidden="true">↗</span>'
    : 'Lipat kembali <span aria-hidden="true">↙</span>';
});
