// 1. Direct Instagram DM target (no Google Sheets / Apps Script)
const INSTAGRAM_DM_URL = "https://ig.me/m/aaradhya__rane";

// 2. Featured Videos (randomly picks 1 below Hero on every load)
const FEATURED_VIDEOS = [
  {
    mp4Url: "",
    driveId: "1X4iHFr_bYU4pS1_YbMXG4lZmTgkMmCg-",
    title: "Selected Dispatch"
  }
];

// 3. Portraits (me_1, me_2, me_3 — shuffled per visitor)
const PORTRAITS = [
  { id: "14lfydOrxEU60xva4HJdEIZADjkmKO8qk", alt: "Aaradhya Rane resting with mountain view" },
  { id: "11w4aA0Q6j9uWQC3IEhTKBuwG6f42dd53", alt: "Aaradhya Rane facing snowy peaks" },
  { id: "1_yUS_gp2QXf4oloHoCA-MRQrj0NZi3yU", alt: "Aaradhya Rane on the road" }
];

// 4. Photography Pool (randomly picks & shuffles EXACTLY 12 per visitor)
const ALL_PHOTOS = [
  { id: "1eQ25trO888dotw8lOeNsGLrp-rPYz48B", alt: "Travel frame 1" },
  { id: "1dxRjAqJ06KDFJyImT0a_kjpMuloHdmf_", alt: "Travel frame 2" },
  { id: "1us6mBEgjOL5Ur_68iN8VSve5EDUqVk-w", alt: "Travel frame 3" },
  { id: "18Z8ZQG-NBPcBLe5q3F5oytyTWz_VAaAD", alt: "Travel frame 4" },
  { id: "1VEU7IWvpxn39w1w3A7segThtaFIumIC-", alt: "Travel frame 5" },
  { id: "1z87-ax8IsPXby-b7GA4Ai3YqFZTnc3gK", alt: "Travel frame 6" },
  { id: "1oWapJQGoZ4byFLHMH7REe9oeqZ3Hg5GM", alt: "Travel frame 7" },
  { id: "1RRTnpoxjP0Un3YMeiDaOXRECRN-FweGZ", alt: "Travel frame 8" },
  { id: "1PauTPc0O0pzI_T4uIS0NQm4_7x1LC9Ll", alt: "Travel frame 9" },
  { id: "1GiUnZfs3UA7iYLfmOtoHKxd3vwlhGgFq", alt: "Travel frame 10" },
  { id: "1H0EihCRvn_hmpFj_IbGugciM8AUJ_oX3", alt: "Travel frame 11" },
  { id: "1ES2zzf_2D-0iO4Ru5XW-TrKc1euzptZj", alt: "Travel frame 12" },
  { id: "1266rkqnZsWxVkMT5xEVPmaQK01eAuWt0", alt: "Travel frame 13" }
];

// 5. Reels Pool (randomly picks & shuffles EXACTLY 5 in 9:16 vertical format per visitor)
const ALL_VIDEOS = [
  { id: "1DeZQIN-0iZSPYMlClBfdQR024bk71ZX1", title: "Reel 1" },
  { id: "162ftspZdBfCnXZr9F7O8wrAdeWLOZISo", title: "Reel 2" },
  { id: "1awJjT6pBVhFK8h2t7pmFckRqOPyzgpjq", title: "Reel 3" },
  { id: "1Qp45PxBDGsEzycLPhQXSnqiDFAOvyP6v", title: "Reel 4" },
  { id: "1BgxP72dFT7n3u1Xmb5PDOHuRT_ZHt-AR", title: "Reel 5" },
  { id: "1fa59Q5xyw_TBws_kef_UpY7GLbG32xQg", title: "Reel 6" }
];

function shuffleAndPick(list, count) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(count, arr.length));
}

function openFullscreen(el) {
  if (el.requestFullscreen) el.requestFullscreen();
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  else if (el.msRequestFullscreen) el.msRequestFullscreen();
}

// Dynamic Scroll Palette Pool (non-pink cinema grades + any CORS-readable image samples)
const SCROLL_GRADES = [
  [[243, 156, 72], [92, 159, 214]],
  [[226, 178, 96], [64, 128, 172]],
  [[112, 180, 198], [238, 146, 76]],
  [[214, 134, 62], [116, 145, 184]],
  [[130, 196, 168], [232, 168, 86]],
  [[240, 184, 110], [82, 136, 196]]
];

const sampledColors = [];

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [h * 360, s, l];
}

function sampleImageColors(img) {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 16, 16);
    const data = ctx.getImageData(0, 0, 16, 16).data;
    for (let i = 0; i < data.length; i += 32) {
      const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
      if (a < 180) continue;
      const [h, s, l] = rgbToHsl(r, g, b);
      const isPink = h > 295 && h < 348;
      if (!isPink && s > 0.3 && l > 0.25 && l < 0.78) {
        sampledColors.push([r, g, b]);
        if (sampledColors.length > 36) sampledColors.shift();
      }
    }
  } catch {
    // CORS-blocked Drive frames keep the cinema grade pool active
  }
}

let lastGradeBucket = -1;

function applyScrollGrade(progressPct) {
  const bucket = Math.floor(progressPct / 16);
  if (bucket === lastGradeBucket) return;
  lastGradeBucket = bucket;

  let primary, secondary;
  if (sampledColors.length >= 4 && bucket % 2 === 1) {
    primary = sampledColors[bucket % sampledColors.length];
    secondary = sampledColors[(bucket * 3 + 1) % sampledColors.length];
  } else {
    const pair = SCROLL_GRADES[bucket % SCROLL_GRADES.length];
    [primary, secondary] = pair;
  }

  const root = document.documentElement.style;
  root.setProperty("--accent", `rgb(${primary[0]}, ${primary[1]}, ${primary[2]})`);
  root.setProperty("--accent-rgb", `${primary[0]}, ${primary[1]}, ${primary[2]}`);
  root.setProperty("--secondary", `rgb(${secondary[0]}, ${secondary[1]}, ${secondary[2]})`);
  root.setProperty("--secondary-rgb", `${secondary[0]}, ${secondary[1]}, ${secondary[2]}`);

  const swatchesEl = document.getElementById("palette-swatches");
  const captionEl = document.getElementById("palette-caption");
  if (swatchesEl) {
    swatchesEl.innerHTML = `
      <span class="palette-swatch" style="background:rgb(${primary[0]},${primary[1]},${primary[2]})"></span>
      <span class="palette-swatch" style="background:rgb(${secondary[0]},${secondary[1]},${secondary[2]})"></span>
    `;
  }
  if (captionEl) captionEl.textContent = `Cut grade #${bucket + 1} · shifts on scroll`;
}

// Movie Timecode + Constant Backdrop Scroll Driver
const progressBar = document.getElementById("reel-progress-bar");
const timecodeEl = document.getElementById("reel-timecode");
const actLabelEl = document.getElementById("reel-act-label");
const acts = Array.from(document.querySelectorAll(".cinema-act"));

function updateMovieScroll() {
  const scrollTop = window.scrollY || window.pageYOffset;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const t = Math.min(1, Math.max(0, scrollTop / maxScroll));
  const pct = t * 100;

  document.documentElement.style.setProperty("--scroll-t", t.toFixed(3));
  if (progressBar) progressBar.style.width = `${pct}%`;

  const totalSeconds = Math.floor(t * 150);
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  if (timecodeEl) timecodeEl.textContent = `REEL 01 · ${mins}:${secs}`;

  let currentAct = "OPENING";
  for (const act of acts) {
    const rect = act.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.45) {
      currentAct = act.dataset.act || currentAct;
    }
  }
  if (actLabelEl) actLabelEl.textContent = currentAct;

  applyScrollGrade(pct);
}

window.addEventListener("scroll", updateMovieScroll, { passive: true });
updateMovieScroll();

// Act-by-Act Reveal
const actObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.1 }
);
acts.forEach((act) => actObserver.observe(act));

// Featured Video: muted playback on scroll when mp4Url is set; Drive iframe fallback
const featuredBox = document.getElementById("featured-player-box");
const featuredMuteBtn = document.getElementById("featured-mute-btn");
const featuredFsBtn = document.getElementById("featured-fs-btn");
const chosenFeatured =
  FEATURED_VIDEOS[Math.floor(Math.random() * FEATURED_VIDEOS.length)];
const featuredDriveSrc = `https://drive.google.com/file/d/${chosenFeatured.driveId}/preview`;
let featuredVideoEl = null;

if (chosenFeatured.mp4Url) {
  featuredBox.innerHTML = `
    <video
      id="featured-video-el"
      src="${chosenFeatured.mp4Url}"
      muted
      playsinline
      loop
      preload="metadata"
    ></video>
  `;
  featuredVideoEl = document.getElementById("featured-video-el");

  featuredMuteBtn.addEventListener("click", () => {
    featuredVideoEl.muted = !featuredVideoEl.muted;
    featuredMuteBtn.textContent = featuredVideoEl.muted ? "Unmute" : "Mute";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) featuredVideoEl.play().catch(() => {});
        else featuredVideoEl.pause();
      });
    },
    { threshold: 0.3 }
  );
  observer.observe(featuredVideoEl);
} else {
  featuredMuteBtn.style.display = "none";
  featuredBox.innerHTML = `
    <iframe
      id="featured-iframe"
      src="${featuredDriveSrc}"
      title="${chosenFeatured.title}"
      allow="autoplay; fullscreen"
      allowfullscreen
    ></iframe>
  `;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const iframe = document.getElementById("featured-iframe");
        if (!iframe) return;
        if (!entry.isIntersecting) iframe.src = "";
        else if (!iframe.getAttribute("src")) iframe.src = featuredDriveSrc;
      });
    },
    { threshold: 0.15 }
  );
  observer.observe(document.getElementById("featured-video"));
}

featuredFsBtn.addEventListener("click", () => {
  const target =
    featuredVideoEl || document.getElementById("featured-iframe") || featuredBox;
  openFullscreen(target);
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

function renderTile(item, container) {
  const url = `https://lh3.googleusercontent.com/d/${item.id}`;
  const tile = document.createElement("div");
  tile.className = "frame-tile";
  const img = document.createElement("img");
  img.src = url;
  img.alt = item.alt;
  img.loading = "lazy";
  img.crossOrigin = "anonymous";
  img.addEventListener("load", () => sampleImageColors(img), { once: true });
  tile.appendChild(img);
  tile.addEventListener("click", () => {
    lightboxImg.src = url;
    lightbox.classList.remove("hidden");
  });
  container.appendChild(tile);
}

// Portraits
const portraitGrid = document.getElementById("portrait-grid");
shuffleAndPick(PORTRAITS, PORTRAITS.length).forEach((p) => renderTile(p, portraitGrid));

// 12 Shuffled Photos
const photoGrid = document.getElementById("photo-grid");
shuffleAndPick(ALL_PHOTOS, 12).forEach((p) => renderTile(p, photoGrid));

lightboxClose.addEventListener("click", () => lightbox.classList.add("hidden"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.add("hidden");
});

// 5 Shuffled Vertical 9:16 Reels
const videoGrid = document.getElementById("video-grid");
shuffleAndPick(ALL_VIDEOS, 5).forEach((video) => {
  const tile = document.createElement("div");
  tile.className = "glass-card reel-tile";
  tile.innerHTML = `
    <div class="reel-media">
      <iframe
        src="https://drive.google.com/file/d/${video.id}/preview"
        title="${video.title}"
        allow="autoplay; fullscreen"
        allowfullscreen
        loading="lazy"
      ></iframe>
    </div>
    <div class="reel-foot">
      <span>${video.title}</span>
      <button type="button" class="reel-fs">&#x26F6; Full Screen</button>
    </div>
  `;
  const iframe = tile.querySelector("iframe");
  tile.querySelector(".reel-fs").addEventListener("click", () => openFullscreen(iframe));
  videoGrid.appendChild(tile);
});

// Direct Instagram DM Enquiry (no Google Sheets)
const form = document.getElementById("enquiry-form");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const scope = document.getElementById("projectType").value;
  const brief = document.getElementById("message").value.trim();
  const text = `Hi Aaradhya, I'm ${name} (${contact}) — ${scope}: ${brief}`;

  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = "Copied! Opening Instagram DM...";
  } catch {
    statusEl.textContent = "Opening Instagram DM...";
  }
  window.open(INSTAGRAM_DM_URL, "_blank", "noopener");
});
