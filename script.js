
    const slides = [
      {
        title: "Alpine Dawn",
        tag: "Switzerland",
        text: "Soft morning light over sharp ridgelines and quiet blue valleys.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85"
      },
    
      {
        title: "Forest Glass",
        tag: "Canada",
        text: "Still water, dense green air, and the kind of silence that feels designed.",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=85"
      },
        {
        title: "Coastal Pulse",
        tag: "Portugal",
        text: "Warm cliffs, white surf, and a route that keeps folding into the horizon.",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=85"
      },
      {
        title: "Desert Curve",
        tag: "Morocco",
        text: "Copper dunes reshape themselves as the sun drops behind the wind.",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1600&q=85"
      },
      {
        title: "City Glow",
        tag: "Japan",
        text: "Rain-polished streets, electric reflections, and motion in every corner.",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=85"
      },
      {
        title: "Glacier Drift",
        tag: "Iceland",
        text: "Ice-blue rivers, volcanic ground, and a sky that never stays the same.",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85"
      },
      {
        title: "Northern Fjord",
        tag: "Norway",
        text: "Deep water, towering cliffs, and quiet villages tucked into the coastline.",
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=85"
      },
      {
        title: "Mountain Escape",
        tag: "Nepal",
        text: "Snow-covered peaks rise above winding trails and peaceful valleys.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85"
      },
     {
        title: "Golden Sands",
        tag: "Dubai",
        text: "Endless dunes shaped by the wind under a brilliant desert sunset.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85"
      },
      {
        title: "Aegean Breeze",
        tag: "Greece",
        text: "White walls, blue water, and sunlight bouncing across the harbor.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85"
     }
    ];

    const track = document.querySelector("#track");
    const viewport = document.querySelector("#viewport");
    const dots = document.querySelector("#dots");
    const thumbs = document.querySelector("#thumbs");
    const progressBar = document.querySelector("#progressBar");
    const currentSlide = document.querySelector("#currentSlide");
    const totalSlides = document.querySelector("#totalSlides");
    const playToggle = document.querySelector("#playToggle");
    const nextBtn = document.querySelector("#nextBtn");
    const prevBtn = document.querySelector("#prevBtn");

    let activeIndex = 0;
    let isPlaying = true;
    let timerId = null;
    let progressId = null;
    let progressStartedAt = 0;
    let dragStartX = 0;
    let dragOffset = 0;
    let isDragging = false;
    const interval = 5200;

    function pad(number) {
      return String(number).padStart(2, "0");
    }

    function buildSlider() {
      totalSlides.textContent = pad(slides.length);

      slides.forEach((slide, index) => {
        const article = document.createElement("article");
        article.className = "slide";
        article.setAttribute("aria-hidden", index === 0 ? "false" : "true");
        article.innerHTML = `
          <img src="${slide.image}" alt="${slide.title}" draggable="false">
          <div class="caption">
            <span class="tag">${slide.tag}</span>
            <h2>${slide.title}</h2>
            <p>${slide.text}</p>
          </div>
        `;
        track.appendChild(article);

        const dot = document.createElement("button");
        dot.className = "dot";
        dot.type = "button";
        dot.setAttribute("aria-label", `Go to ${slide.title}`);
        dot.addEventListener("click", () => goToSlide(index));
        dots.appendChild(dot);

        const thumb = document.createElement("button");
        thumb.className = "thumb";
        thumb.type = "button";
        thumb.setAttribute("aria-label", `Preview ${slide.title}`);
        thumb.innerHTML = `<img src="${slide.image}" alt="">`;
        thumb.addEventListener("click", () => goToSlide(index));
        thumbs.appendChild(thumb);
      });

      updateSlider();
      startAutoplay();
    }

    function updateSlider(offsetPercent = 0) {
      const position = activeIndex * -100 + offsetPercent;
      track.style.transform = `translate3d(${position}%, 0, 0)`;
      currentSlide.textContent = pad(activeIndex + 1);

      [...track.children].forEach((slide, index) => {
        slide.classList.toggle("is-active", index === activeIndex);
        slide.setAttribute("aria-hidden", index === activeIndex ? "false" : "true");
      });

      [...dots.children].forEach((dot, index) => {
        dot.classList.toggle("is-active", index === activeIndex);
        dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
      });

      [...thumbs.children].forEach((thumb, index) => {
        thumb.classList.toggle("is-active", index === activeIndex);
        thumb.setAttribute("aria-current", index === activeIndex ? "true" : "false");
      });
      [...thumbs.children].forEach((thumb, index) => {
      thumb.classList.toggle("is-active", index === activeIndex);

        if (index === activeIndex) {
          thumb.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest"
          });
        }
      });
    }

    function goToSlide(index) {
      activeIndex = (index + slides.length) % slides.length;
      updateSlider();
      restartAutoplay();
    }

    function nextSlide() {
      goToSlide(activeIndex + 1);
    }

    function previousSlide() {
      goToSlide(activeIndex - 1);
    }

    function startAutoplay() {
      stopAutoplay();
      if (!isPlaying) return;

      progressStartedAt = performance.now();
      progressId = requestAnimationFrame(animateProgress);
      timerId = window.setInterval(nextSlide, interval);
    }

    function stopAutoplay() {
      window.clearInterval(timerId);
      cancelAnimationFrame(progressId);
      timerId = null;
      progressId = null;
    }

    function restartAutoplay() {
      progressBar.style.width = "0%";
      startAutoplay();
    }

    function animateProgress(now) {
      const elapsed = now - progressStartedAt;
      const width = Math.min((elapsed / interval) * 100, 100);
      progressBar.style.width = `${width}%`;

      if (width >= 100) {
        progressStartedAt = now;
        progressBar.style.width = "0%";
      }

      progressId = requestAnimationFrame(animateProgress);
    }

    function pointerX(event) {
      return event.touches ? event.touches[0].clientX : event.clientX;
    }

    function handleDragStart(event) {
      isDragging = true;
      dragStartX = pointerX(event);
      dragOffset = 0;
      track.classList.add("is-dragging");
      stopAutoplay();
    }

    function handleDragMove(event) {
      if (!isDragging) return;
      dragOffset = pointerX(event) - dragStartX;
      const offsetPercent = (dragOffset / viewport.clientWidth) * 100;
      updateSlider(offsetPercent);
    }

    function handleDragEnd() {
      if (!isDragging) return;
      const threshold = viewport.clientWidth * 0.16;
      track.classList.remove("is-dragging");

      if (dragOffset > threshold) {
        previousSlide();
      } else if (dragOffset < -threshold) {
        nextSlide();
      } else {
        updateSlider();
        restartAutoplay();
      }

      isDragging = false;
      dragOffset = 0;
    }

    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", previousSlide);

    playToggle.addEventListener("click", () => {
      isPlaying = !isPlaying;
      playToggle.textContent = isPlaying ? "Pause" : "Play";
      playToggle.setAttribute("aria-pressed", String(!isPlaying));
      isPlaying ? startAutoplay() : stopAutoplay();
    });

    viewport.addEventListener("mouseenter", stopAutoplay);
    viewport.addEventListener("mouseleave", () => {
      if (!isDragging) restartAutoplay();
    });
    viewport.addEventListener("mousedown", handleDragStart);
    viewport.addEventListener("mousemove", handleDragMove);
    viewport.addEventListener("mouseup", handleDragEnd);
    viewport.addEventListener("mouseleave", handleDragEnd);
    viewport.addEventListener("touchstart", handleDragStart, { passive: true });
    viewport.addEventListener("touchmove", handleDragMove, { passive: true });
    viewport.addEventListener("touchend", handleDragEnd);

    window.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") nextSlide();
      if (event.key === "ArrowLeft") previousSlide();
      if (event.key === " ") {
        event.preventDefault();
        playToggle.click();
      }
    });

    document.addEventListener("visibilitychange", () => {
      document.hidden ? stopAutoplay() : startAutoplay();
    });

    buildSlider();