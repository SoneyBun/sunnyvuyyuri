// Pair each image in your /images folder with a caption
const photos = [
  { file: "aurapose.png", caption: "Me at VAFBLA States 26" },
  { file: "havensleep.jpg", caption: "Me asleep at Haven DC" },
  { file: "firstsushi.jpg", caption: "First time having sushi" },
  { file: "cacxnsf.jpg", caption: "National Stem Festival 2026's Roblox World Builders event" },
  { file: "govtalk.png", caption: "Pitching a policy to a local politician" },
  { file: "atxdrink.jpg", caption: "Capital One Cafe in Austin, Texas" },
  { file: "firstpoker.jpg", caption: "First time playing poker" },
  { file: "threeties.jpg", caption: "My very tie-ny collection" }
];

const wheelRing = document.getElementById("wheelRing");
const wheelStage = document.getElementById("wheelStage");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

const CARD_WIDTH = 155;
const CARD_GAP = 18;
const totalCards = photos.length;
const angleStep = 360 / totalCards;

const radius = Math.max(
  180,
  Math.round((CARD_WIDTH + CARD_GAP) / (2 * Math.tan(Math.PI / totalCards)))
);

let currentRotation = 0;
let targetRotation = 0;
let isDragging = false;
let startX = 0;
let dragDistance = 0;
let isHovered = false;

// Build and position each two-sided Polaroid card around the Y-axis
photos.forEach((photo, index) => {
  const card = document.createElement("div");
  card.className = "photo-card";

  const tilt = (index % 2 === 0 ? 1 : -1) * ((index % 3) + 1);
  const angle = index * angleStep;

  card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px) rotateZ(${tilt}deg)`;

  // Front face (Photo)
  const front = document.createElement("div");
  front.className = "card-face card-front";

  const img = document.createElement("img");
  img.src = `images/${photo.file}`;
  img.alt = photo.caption;
  img.loading = "lazy";
  front.appendChild(img);

  // Back face (Blank Polaroid backing)
  const back = document.createElement("div");
  back.className = "card-face card-back";

  card.appendChild(front);
  card.appendChild(back);
  wheelRing.appendChild(card);

  card.addEventListener("click", () => {
    if (dragDistance < 6) {
      openLightbox(photo);
    }
  });
});

// Lightbox controls
function openLightbox(photo) {
  if (!lightbox) return;
  lightboxImg.src = `images/${photo.file}`;
  lightboxImg.alt = photo.caption;
  lightboxCaption.textContent = photo.caption;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
    closeLightbox();
  }
});

// Smooth animation loop
function animate() {
  const isModalOpen = lightbox ? lightbox.classList.contains("is-open") : false;

  if (!isDragging && !isHovered && !isModalOpen) {
    targetRotation -= 0.15;
  }

  currentRotation += (targetRotation - currentRotation) * 0.08;
  wheelRing.style.transform = `translateZ(-${radius}px) rotateY(${currentRotation}deg)`;

  requestAnimationFrame(animate);
}

// Pointer drag events
wheelStage.addEventListener("pointerdown", (e) => {
  isDragging = true;
  startX = e.clientX;
  dragDistance = 0;
});

window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - startX;
  startX = e.clientX;
  dragDistance += Math.abs(deltaX);
  targetRotation += deltaX * 0.45;
});

window.addEventListener("pointerup", () => {
  isDragging = false;
});

wheelStage.addEventListener("mouseenter", () => {
  isHovered = true;
});

wheelStage.addEventListener("mouseleave", () => {
  isHovered = false;
});

wheelStage.addEventListener(
  "wheel",
  (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 0) {
      e.preventDefault();
      targetRotation -= delta * 0.25;
    }
  },
  { passive: false }
);

animate();
