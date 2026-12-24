// 1. Connected Google Apps Script Web App URL
const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz_RX03NE91MhR4X3cCmVsHY-wVJV0w6EdWeL_kDkOeMHaySCVpbT48upZihlJ0oUK4/exec";

// 2. Your YouTube Playlist ID
const YT_PLAYLIST_ID = "PLT5Lk8xPegn0";

// 3. Featured Videos (randomly picks 1 below Hero on every load)
const FEATURED_VIDEOS = [
  { id: "1X4iHFr_bYU4pS1_YbMXG4lZmTgkMmCg-", title: "Featured Travel Film" }
];

// 4. All 3 Portraits (me_1, me_2, me_3)
const PORTRAITS = [
  { id: "14lfydOrxEU60xva4HJdEIZADjkmKO8qk", alt: "Aaradhya resting with mountain view" },
  { id: "11w4aA0Q6j9uWQC3IEhTKBuwG6f42dd53", alt: "Aaradhya facing snowy peaks" },
  { id: "1_yUS_gp2QXf4oloHoCA-MRQrj0NZi3yU", alt: "Aaradhya on the road" }
];

// 5. Travel Photography Pool (site randomly picks & shuffles EXACTLY 12)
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

// 6. Reels Pool (site randomly picks & shuffles EXACTLY 5 in 9:16 vertical format)
const ALL_VIDEOS = [
  { id: "1DeZQIN-0iZSPYMlClBfdQR024bk71ZX1", title: "Reel 1" },
  { id: "162ftspZdBfCnXZr9F7O8wrAdeWLOZISo", title: "Reel 2" },
  { id: "1awJjT6pBVhFK8h2t7pmFckRqOPyzgpjq", title: "Reel 3" },
  { id: "1Qp45PxBDGsEzycLPhQXSnqiDFAOvyP6v", title: "Reel 4" },
  { id: "1BgxP72dFT7n3u1Xmb5PDOHuRT_ZHt-AR", title: "Reel 5" },
  { id: "1fa59Q5xyw_TBws_kef_UpY7GLbG32xQg", title: "Reel 6" }
];

// Helper: Fisher-Yates shuffle
function shuffleAndPick(list, count) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(count, arr.length));
}

// Helper: Cross-browser Fullscreen (PC + Mobile)
function openFullscreen(el) {
  if (el.requestFullscreen) el.requestFullscreen();
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  else if (el.msRequestFullscreen) el.msRequestFullscreen();
}

// Render Random Featured Video + Stop on Scroll Away
const featuredBox = document.getElementById("featured-player-box");
const featuredFsBtn = document.getElementById("featured-fs-btn");
const chosenFeatured =
  FEATURED_VIDEOS[Math.floor(Math.random() * FEATURED_VIDEOS.length)];
const featuredSrc = `https://drive.google.com/file/d/${chosenFeatured.id}/preview`;

function mountFeaturedIframe() {
  if (!featuredBox.querySelector("iframe")) {
    featuredBox.innerHTML = `
      <iframe
        id="featured-iframe"
        src="${featuredSrc}"
        title="${chosenFeatured.title}"
        allow="autoplay; fullscreen"
        allowfullscreen
      ></iframe>
    `;
  }
}
mountFeaturedIframe();

featuredFsBtn.addEventListener("click", () => {
  const iframe = document.getElementById("featured-iframe");
  if (iframe) openFullscreen(iframe);
});

const featuredObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const iframe = document.getElementById("featured-iframe");
      if (!iframe) return;
      if (!entry.isIntersecting) {
        iframe.src = "";
      } else if (!iframe.getAttribute("src")) {
        iframe.src = featuredSrc;
      }
    });
  },
  { threshold: 0.15 }
);
featuredObserver.observe(document.getElementById("featured-video"));

// Lightbox Elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

function renderPhotoCard(item, container) {
  const url = `https://lh3.googleusercontent.com/d/${item.id}`;
  const card = document.createElement("div");
  card.className = "photo-card";
  card.innerHTML = `<img src="${url}" alt="${item.alt}" loading="lazy" />`;
  card.addEventListener("click", () => {
    lightboxImg.src = url;
    lightbox.classList.remove("hidden");
  });
  container.appendChild(card);
}

// Render 3 Portraits
const portraitGrid = document.getElementById("portrait-grid");
PORTRAITS.forEach((p) => renderPhotoCard(p, portraitGrid));

// Render Exactly 12 Shuffled Photos
const photoGrid = document.getElementById("photo-grid");
shuffleAndPick(ALL_PHOTOS, 12).forEach((p) => renderPhotoCard(p, photoGrid));

lightboxClose.addEventListener("click", () => lightbox.classList.add("hidden"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.add("hidden");
});

// Render Exactly 5 Shuffled Vertical 9:16 Reels with Full Screen button
const videoGrid = document.getElementById("video-grid");
shuffleAndPick(ALL_VIDEOS, 5).forEach((video) => {
  const card = document.createElement("div");
  card.className = "video-card";
  card.innerHTML = `
    <div class="reel-frame-wrap">
      <iframe
        src="https://drive.google.com/file/d/${video.id}/preview"
        title="${video.title}"
        allow="autoplay; fullscreen"
        allowfullscreen
        loading="lazy"
      ></iframe>
    </div>
    <div class="video-meta">
      <span>${video.title}</span>
      <button type="button" class="fs-btn" title="Full Screen">&#x26F6; Full Screen</button>
    </div>
  `;
  const iframe = card.querySelector("iframe");
  card.querySelector(".fs-btn").addEventListener("click", () => {
    openFullscreen(iframe);
  });
  videoGrid.appendChild(card);
});

// Floating YouTube Playlist Player
let ytPlayer = null;
let isPlaying = false;

const playPauseBtn = document.getElementById("play-pause");
const prevBtn = document.getElementById("prev-track");
const nextBtn = document.getElementById("next-track");
const togglePanelBtn = document.getElementById("toggle-panel");
const ytMiniPanel = document.getElementById("yt-mini-panel");

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player("yt-player", {
    height: "170",
    width: "300",
    playerVars: {
      listType: "playlist",
      list: YT_PLAYLIST_ID,
      rel: 0,
      modestbranding: 1,
      playsinline: 1
    },
    events: {
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          isPlaying = true;
          playPauseBtn.innerHTML = "&#10074;&#10074;";
        } else if (
          event.data === YT.PlayerState.PAUSED ||
          event.data === YT.PlayerState.ENDED
        ) {
          isPlaying = false;
          playPauseBtn.innerHTML = "&#9654;";
        }
      },
      onError: () => {
        if (ytPlayer && ytPlayer.nextVideo) ytPlayer.nextVideo();
      }
    }
  });
};

playPauseBtn.addEventListener("click", () => {
  if (!ytPlayer) return;
  if (isPlaying) ytPlayer.pauseVideo();
  else ytPlayer.playVideo();
});

prevBtn.addEventListener("click", () => {
  if (ytPlayer && ytPlayer.previousVideo) ytPlayer.previousVideo();
});

nextBtn.addEventListener("click", () => {
  if (ytPlayer && ytPlayer.nextVideo) ytPlayer.nextVideo();
});

togglePanelBtn.addEventListener("click", () => {
  ytMiniPanel.classList.toggle("collapsed");
});

// Handle Enquiry Form -> Google Sheets
const form = document.getElementById("enquiry-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  statusEl.textContent = "";

  const payload = {
    name: document.getElementById("name").value.trim(),
    contact: document.getElementById("contact").value.trim(),
    projectType: document.getElementById("projectType").value,
    message: document.getElementById("message").value.trim()
  };

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    statusEl.textContent = "Enquiry sent! I will get back to you soon.";
    statusEl.style.color = "#4ade80";
    form.reset();
  } catch (err) {
    statusEl.textContent = "Something went wrong. Please message me on Instagram instead.";
    statusEl.style.color = "#f87171";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Enquiry";
  }
});