// Krushi Grand Events - Interactive Gallery
(function () {
  const body = document.body;
  const configuredWa = (body.getAttribute('data-wa-number') || '').trim();
  const configuredIg = (body.getAttribute('data-insta-url') || '').trim();
  const configuredGoogle = (body.getAttribute('data-google-url') || '').trim();

  const whatsappNumber = configuredWa;
  const instagramUrl = configuredIg || 'https://instagram.com';
  const googleUrl = configuredGoogle || 'https://google.com';

  // Category image sources
  const marriageImages = [
    'images/marriage/WhatsApp Image 2025-08-18 at 11.13.11_fb655879.jpg',
    'images/marriage/WhatsApp Image 2025-08-18 at 11.17.38_5f183856.jpg',
    'images/marriage/WhatsApp Image 2025-08-18 at 11.21.02_a79b7c93.jpg',
    'images/marriage/WhatsApp Image 2025-08-18 at 11.21.04_6b23a616.jpg',
    'images/marriage/WhatsApp Image 2025-08-18 at 11.21.04_b400adf2.jpg',
    'images/marriage/WhatsApp Image 2025-08-18 at 11.21.06_18ea50a7.jpg'
  ];
  const birthdayImages = [
    'images/birthday/WhatsApp Image 2025-08-18 at 11.09.12_1e379923.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.09.43_c62b9f49.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.10.24_a115da7e.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.11.23_99b5f6a2.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.11.39_208b0c36.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.13.09_53254268.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.14.17_477584c7.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.16.49_9753816e.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.16.52_e1e179aa.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.17.04_f5ad6c4e.jpg',
    'images/birthday/WhatsApp Image 2025-08-18 at 11.21.06_9eae7f26.jpg'
  ];
  const contactImages = [
    
    'images/contact/WhatsApp Image 2025-08-18 at 11.21.06_b101a7ea.jpg',
    'images/contact/WhatsApp Image 2025-08-18 at 11.21.07_adf411f4.jpg'
  ];

  // Videos
  const videoSources = [
    { type: 'file', src: 'vedios/WhatsApp Video 2025-08-18 at 21.04.11_c4e1f17d.mp4', title: 'Video 1' },
    { type: 'file', src: 'vedios/WhatsApp Video 2025-08-18 at 21.04.30_3f9c5c76.mp4', title: 'Video 2' },
    { type: 'file', src: 'vedios/WhatsApp Video 2025-08-18 at 21.05.29_a9958ace.mp4', title: 'Video 3' },
    { type: 'file', src: 'vedios/WhatsApp Video 2025-08-18 at 21.06.17_0629c20d.mp4', title: 'Video 4' },
    { type: 'file', src: 'vedios/WhatsApp Video 2025-08-18 at 21.11.41_be14eede.mp4', title: 'Video 5' }
  ];

  // Keep all files within a category; only dedupe exact duplicates
  function dedupeExact(images) { return Array.from(new Set(images)); }

  const marriage = dedupeExact(marriageImages);
  const birthday = dedupeExact(birthdayImages);
  const contact = dedupeExact(contactImages);

  // Link builders
  function buildWhatsAppHref() {
    const base = 'https://wa.me/';
    const message = encodeURIComponent('Hello! I am interested in your event services.');
    if (whatsappNumber) return `${base}${encodeURIComponent(whatsappNumber)}?text=${message}`;
    return `${base}?text=${message}`;
  }

  function renderLinks() {
    const wa = document.getElementById('whatsappLink');
    const ig = document.getElementById('instagramLink');
    const gg = document.getElementById('googleLink');
    if (wa) wa.href = buildWhatsAppHref();
    if (ig) ig.href = instagramUrl;
    if (gg) gg.href = googleUrl;
    const fwa = document.getElementById('fabWhatsApp');
    const fig = document.getElementById('fabInsta');
    const fgg = document.getElementById('fabGoogle');
    if (fwa) fwa.href = buildWhatsAppHref();
    if (fig) fig.href = instagramUrl;
    if (fgg) fgg.href = googleUrl;
  }

  // Generic carousel renderer
  function renderCarouselWithRefs(rootId, images) {
    const root = document.getElementById(rootId);
    if (!root) return;
    const track = root.querySelector('.carousel__track');
    const dots = root.querySelector('.carousel__dots');
    const prevBtn = root.querySelector('.carousel__btn--prev');
    const nextBtn = root.querySelector('.carousel__btn--next');
    if (!track || !dots || !prevBtn || !nextBtn) return;

    track.innerHTML = '';
    dots.innerHTML = '';

    const fragmentSlides = document.createDocumentFragment();
    const fragmentDots = document.createDocumentFragment();

    images.forEach((src, i) => {
      const slide = document.createElement('button');
      slide.className = 'carousel__slide';
      slide.type = 'button';
      slide.dataset.index = String(i);

      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = `Slide ${i + 1}`;
      img.src = src;
      img.style.cursor = 'pointer';

      slide.appendChild(img);
      fragmentSlides.appendChild(slide);

      const dot = document.createElement('button');
      dot.className = 'carousel__dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      fragmentDots.appendChild(dot);
    });

    track.appendChild(fragmentSlides);
    dots.appendChild(fragmentDots);

    const slides = Array.from(track.children);
    const dotButtons = Array.from(dots.children);

    let currentIndex = 0;
    function updateDots() { dotButtons.forEach((d, idx) => d.classList.toggle('is-active', idx === currentIndex)); }
    function snapTo(index) {
      currentIndex = (index + slides.length) % slides.length;
      const left = slides[currentIndex].offsetLeft;
      track.scrollTo({ left, behavior: 'smooth' });
      updateDots();
    }

    prevBtn.addEventListener('click', () => snapTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => snapTo(currentIndex + 1));
    dotButtons.forEach((btn, idx) => btn.addEventListener('click', () => snapTo(idx)));

    // Only attach click event to the image, not the entire slide
    slides.forEach((slide) => {
      const img = slide.querySelector('img');
      if (img) {
        // Removed lightbox functionality - image click does nothing now
        img.style.cursor = 'default';
      }
    });

    let autoplayId = 0;
    function startAutoplay() { stopAutoplay(); autoplayId = window.setInterval(() => snapTo(currentIndex + 1), 3500); }
    function stopAutoplay() { if (autoplayId) window.clearInterval(autoplayId); }
    root.addEventListener('mouseenter', stopAutoplay);
    root.addEventListener('mouseleave', startAutoplay);
    updateDots(); //startAutoplay();
  }

  // Render top highlights
  function renderHighlights() {
    const highlights = [...marriage.slice(1, 3), ...birthday.slice(0, 3)];
    renderCarouselWithRefs('carousel', highlights);
  }

  // Galleries
  function renderGallery(containerId, images) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    images.forEach((src, index) => {
      const card = document.createElement('figure');
      card.className = 'card';
      card.tabIndex = 0;
      card.dataset.index = String(index);

      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = `Gallery image ${index + 1}`;
      img.src = src;
      img.style.cursor = 'pointer';

      const badge = document.createElement('figcaption');
      badge.className = 'card__badge';
      badge.textContent = 'KRUSHI';

      card.appendChild(img);
      card.appendChild(badge);
      fragment.appendChild(card);

      // Only attach click event to the image, not the entire card
      img.addEventListener('click', () => {
        // Removed lightbox functionality - image click does nothing now
      });
      card.addEventListener('keydown', (e) => { 
        if (e.key === 'Enter') {
          // Removed lightbox functionality - Enter key does nothing now
        } 
      });
    });
    grid.appendChild(fragment);
  }

  // Videos
  function renderVideos() {
    const root = document.getElementById('videoCarousel');
    if (root) {
      const track = root.querySelector('#videoCarouselTrack');
      const dots = root.querySelector('#videoCarouselDots');
      const prevBtn = root.querySelector('.carousel__btn--prev');
      const nextBtn = root.querySelector('.carousel__btn--next');
      if (track && dots && prevBtn && nextBtn) {
        track.innerHTML = '';
        dots.innerHTML = '';
        const slidesFrag = document.createDocumentFragment();
        const dotsFrag = document.createDocumentFragment();
        videoSources.forEach((v, i) => {
          const slide = document.createElement('div');
          slide.className = 'carousel__slide';
          const thumb = document.createElement('div');
          thumb.className = 'video-card';
          let durationEl;
          if (v.type === 'file') {
            const video = document.createElement('video');
            video.src = v.src; video.controls = false; video.playsInline = true; video.preload = 'metadata';
            video.addEventListener('loadedmetadata', () => {
              durationEl.textContent = formatDuration(video.duration);
            });
            video.addEventListener('error', () => slide.remove());
            enhanceVideoForHover(video);
            thumb.appendChild(video);
          } else {
            const iframe = document.createElement('iframe');
            iframe.src = v.src; iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; iframe.allowFullscreen = true;
            thumb.appendChild(iframe);
          }
          const label = document.createElement('div'); label.className = 'video-card__badge'; label.textContent = v.title || 'Video';
          const play = document.createElement('div'); play.className = 'video-card__play';
          const meta = document.createElement('div'); meta.className = 'video-meta'; meta.innerHTML = `<span>${v.title || 'Video'}</span>`;
          durationEl = document.createElement('span'); durationEl.className = 'video-duration'; durationEl.textContent = '0:00';
          meta.appendChild(durationEl);
          thumb.appendChild(label); thumb.appendChild(play); thumb.appendChild(meta);
          slide.appendChild(thumb);
          slidesFrag.appendChild(slide);

          const dot = document.createElement('button'); dot.className = 'carousel__dot'; dot.type = 'button'; dot.setAttribute('aria-label', `Go to video ${i + 1}`); dotsFrag.appendChild(dot);
        });
        track.appendChild(slidesFrag);
        dots.appendChild(dotsFrag);

        const slides = Array.from(track.children);
        const dotButtons = Array.from(dots.children);
        let currentIndex = 0;
        function updateDots() { dotButtons.forEach((d, idx) => d.classList.toggle('is-active', idx === currentIndex)); }
        function snapTo(index) {
          currentIndex = (index + slides.length) % slides.length;
          const left = slides[currentIndex].offsetLeft;
          track.scrollTo({ left, behavior: 'smooth' });
          updateDots();
        }
        prevBtn.addEventListener('click', () => snapTo(currentIndex - 1));
        nextBtn.addEventListener('click', () => snapTo(currentIndex + 1));
        dotButtons.forEach((btn, idx) => btn.addEventListener('click', () => snapTo(idx)));
        updateDots();
      }
    }

    const grid = document.getElementById('videoGrid');
    if (grid) {
      grid.innerHTML = '';
      const frag = document.createDocumentFragment();
      videoSources.forEach((v, i) => {
        const card = renderVideoElement(v.src, i);
        frag.appendChild(card);
      });
      grid.appendChild(frag);
    }
  }

  // Contact carousel
  function renderContactCarousel() {
    renderCarouselWithRefs('contactCarousel', contact);
  }

  // Cursor glow effect
  function wireCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;
    window.addEventListener('pointermove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });
  }

  // Helper: format seconds to M:SS
  function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(seconds || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  // Helper: enhance video interactions (hover play, click fullscreen)
  function enhanceVideoForHover(video) {
    // Default: hide controls, allow inline autoplay without gesture
    video.controls = false;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    const onEnter = () => {
      // Try to play muted on hover
      video.play().catch(() => {});
    };
    const onLeave = () => {
      video.pause();
    };
    const onClick = async () => {
      try {
        // Enter fullscreen if available
        if (video.requestFullscreen) {
          await video.requestFullscreen();
        } else if (video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
        // Unmute and show controls in fullscreen
        video.muted = false;
        video.controls = true;
        await video.play().catch(() => {});
      } catch (e) { /* ignore */ }
    };

    video.addEventListener('pointerenter', onEnter);
    video.addEventListener('pointerleave', onLeave);
    video.addEventListener('click', onClick);
  }

  function renderVideoElement(videoSrc, index) {
    const videoCard = document.createElement('div');
    videoCard.className = 'video-card';
    
    const video = document.createElement('video');
    video.src = videoSrc;
    video.muted = true;
    video.controls = false;
    video.preload = 'metadata';
    
    // Create play icon
    const playIcon = document.createElement('div');
    playIcon.className = 'video-card__play-icon';
    playIcon.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z"/>
      </svg>
    `;
    
    // Create overlay with title and duration
    const overlay = document.createElement('div');
    overlay.className = 'video-card__overlay';
    
    const title = document.createElement('div');
    title.className = 'video-card__title';
    title.textContent = `Video ${index + 1}`;
    
    const duration = document.createElement('div');
    duration.className = 'video-card__duration';
    duration.textContent = '00:00';
    
    // Get video duration when metadata loads
    video.addEventListener('loadedmetadata', () => {
      duration.textContent = formatDuration(video.duration);
    });
    
    overlay.appendChild(title);
    overlay.appendChild(duration);
    
    // Hover to play (muted, no controls)
    videoCard.addEventListener('mouseenter', () => {
      video.play();
    });
    
    videoCard.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
    
    // Click to fullscreen (unmuted, controls visible)
    videoCard.addEventListener('click', () => {
      video.muted = false;
      video.controls = true;
      
      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
      }
      
      video.play();
    });
    
    videoCard.appendChild(video);
    videoCard.appendChild(playIcon);
    videoCard.appendChild(overlay);
    
    return videoCard;
  }

  // Init
  renderLinks();
  renderHighlights();
  renderGallery('galleryMarriage', marriage);
  renderGallery('galleryBirthday', birthday);
  renderContactCarousel();
  renderVideos();
  wireCursorGlow();
  setYear();
  function setYear() { const el = document.getElementById('year'); if (el) el.textContent = String(new Date().getFullYear()); }
})();