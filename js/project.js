const params = new URLSearchParams(window.location.search);
const project = PROJECTS.find((item) => item.id === params.get('id')) || PROJECTS[0];
const detail = document.querySelector('#project-detail');
let currentIndex = 0;

function normalizeMediaItem(item) {
  if (typeof item === 'string') {
    return { type: 'image', src: item };
  }

  const type = item.type || (/\.(mp4|webm|mov)$/i.test(item.src) ? 'video' : 'image');
  return { ...item, type };
}

const rawMedia = project.media || project.images || [project.cover];
const mediaItems = rawMedia.map(normalizeMediaItem);

function isVideo(item) {
  return item.type === 'video' || /\.(mp4|webm|mov)$/i.test(item.src);
}

function mediaAlt(index) {
  return `${project.title} ${isVideo(mediaItems[index]) ? '영상' : '이미지'} ${index + 1}`;
}

document.title = `${project.title} · Portfolio`;

detail.innerHTML = `
  <section class="detail-head">
    <a class="back-link" href="index.html">← Back</a>
    <div>
      <p>${project.year} · ${(project.categories || [project.category]).join(' · ')}</p>
      <h1>${project.title}</h1>
    </div>
    <p>${project.role}</p>
  </section>

  <section class="slider" aria-label="${project.title} media slider">
    <div class="slider-frame">
      <button class="media-open" type="button" aria-label="Open gallery view">
        <div id="slide-media"></div>
      </button>
      <button class="slider-btn prev" type="button" aria-label="Previous media">‹</button>
      <button class="slider-btn next" type="button" aria-label="Next media">›</button>
    </div>
    <div class="dots" id="dots" aria-label="Media pagination"></div>
  </section>

  <section class="detail-text">
    <h2>Overview</h2>
    <p>${project.description}</p>
  </section>

  <aside class="lightbox" id="lightbox" aria-hidden="true" aria-label="Gallery view">
    <button class="lightbox-close" type="button" aria-label="Close gallery">×</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous media">‹</button>
    <div id="lightbox-media" class="lightbox-media"></div>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Next media">›</button>
    <div class="dots lightbox-dots" id="lightbox-dots" aria-label="Lightbox media pagination"></div>
  </aside>
`;

const slideMedia = document.querySelector('#slide-media');
const dots = document.querySelector('#dots');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const openMedia = document.querySelector('.media-open');
const lightbox = document.querySelector('#lightbox');
const lightboxMedia = document.querySelector('#lightbox-media');
const lightboxDots = document.querySelector('#lightbox-dots');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const lightboxClose = document.querySelector('.lightbox-close');

function renderImage(src, alt, isLightbox = false) {
  return `<img src="${src}" alt="${alt}" onerror="this.src='assets/images/placeholder.svg'" ${isLightbox ? '' : 'loading="lazy"'} />`;
}

function videoType(src) {
  if (/\.webm$/i.test(src)) return 'video/webm';
  if (/\.mov$/i.test(src)) return 'video/quicktime';
  return 'video/mp4';
}

function renderVideo(item, isLightbox = false) {
  const poster = item.poster ? ` poster="${item.poster}"` : '';
  const controls = isLightbox ? ' controls autoplay' : ' muted playsinline preload="metadata"';
  const label = isLightbox ? '' : '<span class="play-badge" aria-hidden="true">▶</span>';
  return `
    <div class="video-wrap">
      <video${poster}${controls} playsinline>
        <source src="${item.src}" type="${videoType(item.src)}">
      </video>
      ${label}
    </div>
  `;
}

function renderMedia(container, index, isLightbox = false) {
  const item = mediaItems[index];
  container.innerHTML = isVideo(item)
    ? renderVideo(item, isLightbox)
    : renderImage(item.src, `${mediaAlt(index)}${isLightbox ? ' 확대 보기' : ''}`, isLightbox);
}

function setActiveDots(container) {
  container.querySelectorAll('button').forEach((dot, dotIndex) => {
    dot.classList.toggle('is-active', dotIndex === currentIndex);
  });
}

function updateSlide(index) {
  currentIndex = (index + mediaItems.length) % mediaItems.length;
  renderMedia(slideMedia, currentIndex);
  if (lightbox.classList.contains('is-open')) renderMedia(lightboxMedia, currentIndex, true);
  openMedia.setAttribute('aria-label', `Open ${mediaAlt(currentIndex)} gallery view`);
  setActiveDots(dots);
  setActiveDots(lightboxDots);
}

function openLightbox() {
  renderMedia(lightboxMedia, currentIndex, true);
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-lightbox-open');
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-lightbox-open');
  lightboxMedia.innerHTML = '';
  openMedia.focus();
}

const dotButtons = mediaItems.map((_, index) => `
  <button type="button" aria-label="Go to media ${index + 1}"></button>
`).join('');

dots.innerHTML = dotButtons;
lightboxDots.innerHTML = dotButtons;

dots.querySelectorAll('button').forEach((dot, index) => {
  dot.addEventListener('click', () => updateSlide(index));
});

lightboxDots.querySelectorAll('button').forEach((dot, index) => {
  dot.addEventListener('click', () => updateSlide(index));
});

prev.addEventListener('click', () => updateSlide(currentIndex - 1));
next.addEventListener('click', () => updateSlide(currentIndex + 1));
lightboxPrev.addEventListener('click', () => updateSlide(currentIndex - 1));
lightboxNext.addEventListener('click', () => updateSlide(currentIndex + 1));
openMedia.addEventListener('click', openLightbox);
lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') updateSlide(currentIndex - 1);
  if (event.key === 'ArrowRight') updateSlide(currentIndex + 1);
  if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
});

updateSlide(0);
