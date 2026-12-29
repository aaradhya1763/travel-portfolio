// 1. Direct Instagram DM target (no Google Sheets / Apps Script)
const INSTAGRAM_DM_URL = "https://ig.me/m/aaradhya__rane";

// 2. Featured Videos (randomly picks 1 below Hero on every load)
// Add a direct mp4Url (e.g. "media/featured.mp4") for true muted scroll autoplay;
// falls back to Google Drive /preview iframe when mp4Url is blank.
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
  tile.innerHTML = `<img src="${url}" alt="${item.alt}" loading="lazy" />`;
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
  tile.className = "reel-tile";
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
