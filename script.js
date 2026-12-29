:root {
  --bg: #090c10;
  --bg-alt: #0f151d;
  --card: #151e29;
  --text: #f3f5f8;
  --muted: #9fb0c3;
  --saffron: #f49d4a;
  --saffron-hover: #ffae5e;
  --mountain-blue: #5b9bd5;
  --border: rgba(147, 185, 224, 0.16);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Noto Sans Devanagari", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 5%;
  background: rgba(9, 12, 16, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.brand {
  color: var(--text);
  text-decoration: none;
  font-weight: 700;
  letter-spacing: 0.1em;
  font-size: 0.92rem;
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand-tagline {
  color: var(--saffron);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  font-weight: 500;
}

.nav-links {
  display: flex;
  gap: 1.15rem;
}

.nav-links a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.88rem;
}

.nav-links a:hover {
  color: var(--saffron);
}

.btn-ig-nav,
.btn-primary,
.btn-secondary {
  display: inline-block;
  text-decoration: none;
  font-weight: 600;
  border-radius: 999px;
  transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;
  cursor: pointer;
  border: none;
}

.btn-ig-nav {
  background: var(--saffron);
  color: #0b0e12;
  padding: 0.48rem 0.98rem;
  font-size: 0.82rem;
  white-space: nowrap;
}

.btn-primary {
  background: var(--saffron);
  color: #0b0e12;
  padding: 0.78rem 1.5rem;
  font-size: 0.95rem;
}

.btn-primary:hover,
.btn-ig-nav:hover {
  background: var(--saffron-hover);
  transform: translateY(-1px);
}

.btn-secondary {
  background: rgba(91, 155, 213, 0.08);
  color: var(--text);
  border: 1px solid rgba(91, 155, 213, 0.4);
  padding: 0.78rem 1.5rem;
  font-size: 0.95rem;
}

.btn-secondary:hover {
  background: rgba(91, 155, 213, 0.2);
  border-color: var(--mountain-blue);
}

.btn-sm {
  padding: 0.48rem 1rem;
  font-size: 0.82rem;
}

.hero {
  min-height: 76vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 4rem 6%;
  background:
    linear-gradient(to bottom, rgba(9, 12, 16, 0.55), rgba(9, 12, 16, 0.96)),
    url("https://lh3.googleusercontent.com/d/1PauTPc0O0pzI_T4uIS0NQm4_7x1LC9Ll") center/cover no-repeat;
}

.hero-content {
  max-width: 720px;
}

.marathi-banner {
  display: inline-block;
  color: var(--saffron);
  font-size: clamp(1rem, 2.4vw, 1.35rem);
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 0.25rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(244, 157, 74, 0.45);
  background: rgba(244, 157, 74, 0.1);
  margin-bottom: 0.9rem;
}

.eyebrow {
  font-size: 0.78rem;
  letter-spacing: 0.2em;
  color: var(--mountain-blue);
  margin-bottom: 0.75rem;
  font-weight: 600;
}

.hero h1 {
  font-size: clamp(2.2rem, 6vw, 4rem);
  line-height: 1.1;
  margin-bottom: 1rem;
}

.subtitle {
  color: #d6e0ea;
  font-size: 1.05rem;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 0.9rem;
  justify-content: center;
  flex-wrap: wrap;
}

.section {
  padding: 4.5rem 5%;
}

.section-alt {
  background: var(--bg-alt);
}

.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 2.5rem;
}

.section-header h2 {
  font-size: clamp(1.6rem, 3.5vw, 2.2rem);
  margin-bottom: 0.4rem;
}

.section-header h2::after {
  content: "";
  display: block;
  width: 48px;
  height: 3px;
  margin: 0.55rem auto 0;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--saffron), var(--mountain-blue));
}

.section-header p {
  color: var(--muted);
}

/* Featured Video */
.featured-video-wrap {
  max-width: 960px;
  margin: 0 auto;
}

.featured-player-box {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--border);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);
}

.featured-player-box iframe,
.featured-player-box video {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  object-fit: cover;
}

.featured-video-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.6rem;
  margin-top: 0.8rem;
}

/* Portraits Grid */
.portrait-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 320px));
  justify-content: center;
  gap: 1.25rem;
}

/* Photography Grid: 4 columns = 3 full rows of 4 */
.photo-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.photo-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: var(--card);
  border: 1px solid var(--border);
  aspect-ratio: 4 / 5;
  cursor: pointer;
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.photo-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.photo-card:hover {
  transform: scale(1.08);
  z-index: 20;
  border-color: var(--saffron);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.7);
  background: #070a0e;
}

.photo-card:hover img {
  object-fit: contain;
}

.cta-strip {
  margin-top: 2.5rem;
  padding: 1.75rem;
  border-radius: 14px;
  background: var(--card);
  border: 1px solid var(--border);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

/* Vertical 9:16 Reels Grid: 5 columns */
.video-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

.video-card {
  position: relative;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.video-card:hover {
  transform: scale(1.06);
  z-index: 20;
  border-color: var(--mountain-blue);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.7);
}

.reel-frame-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 16;
  background: #000;
}

.reel-frame-wrap iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

.video-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  padding: 0.6rem 0.7rem;
  font-size: 0.8rem;
  color: var(--muted);
}

.fs-btn {
  background: rgba(91, 155, 213, 0.14);
  color: var(--text);
  border: 1px solid rgba(91, 155, 213, 0.35);
  border-radius: 6px;
  padding: 0.28rem 0.55rem;
  font-size: 0.75rem;
  cursor: pointer;
  white-space: nowrap;
}

.fs-btn:hover {
  background: var(--saffron);
  color: #0b0e12;
  border-color: var(--saffron);
}

/* Enquiry Form */
.enquiry-form {
  max-width: 560px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-group label {
  font-size: 0.88rem;
  color: #d6e0ea;
}

.form-group input,
.form-group select,
.form-group textarea {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.75rem 0.9rem;
  color: var(--text);
  font-size: 0.95rem;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--mountain-blue);
}

.full-width {
  width: 100%;
}

.form-status {
  text-align: center;
  font-size: 0.9rem;
  min-height: 1.2rem;
}

.footer {
  padding: 1.75rem 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.88rem;
}

.footer-tagline {
  color: var(--saffron);
  font-size: 0.8rem;
}

.footer a {
  color: var(--saffron);
  text-decoration: none;
  font-weight: 600;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(5, 8, 12, 0.94);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  padding: 1.5rem;
}

.lightbox.hidden {
  display: none;
}

.lightbox img {
  max-width: 92vw;
  max-height: 75vh;
  border-radius: 10px;
  object-fit: contain;
}

.lightbox-close {
  position: absolute;
  top: 1rem;
  right: 1.5rem;
  background: none;
  border: none;
  color: #fff;
  font-size: 2.2rem;
  cursor: pointer;
}

@media (max-width: 1024px) {
  .photo-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .video-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .nav-links {
    display: none;
  }
  .portrait-grid {
    grid-template-columns: 1fr;
  }
  .photo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .video-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
