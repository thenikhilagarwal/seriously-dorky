document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const dropdownMenu = document.getElementById('dropdownMenu');

  // Theme toggle wrapper in the pill
  const pillThemeWrapper = document.getElementById('pillThemeWrapper');

  // Menu toggle state views
  const menuStateClosed = document.getElementById('menuStateClosed');
  const menuStateOpen = document.getElementById('menuStateOpen');

  // Search Pill elements
  const controlPill = document.getElementById('controlPill');
  const searchPill = document.getElementById('searchPill');
  const openSearchBtn = document.getElementById('openSearchBtn');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchInput = document.getElementById('searchInput');

  // Load theme from localStorage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }

  // Toggle Theme
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // Menu State
  let isMenuOpen = false;

  const openMenu = () => {
    isMenuOpen = true;

    // Toggle active state in toggle button text and icon
    if (menuStateClosed && menuStateOpen) {
      menuStateClosed.classList.add('hidden');
      menuStateOpen.classList.remove('hidden');
    }

    // Hide theme toggle in pill with smooth transitions
    if (pillThemeWrapper) {
      pillThemeWrapper.classList.replace('w-8', 'w-8');
      pillThemeWrapper.classList.replace('opacity-100', 'opacity-0');
      pillThemeWrapper.classList.replace('scale-100', 'scale-0');
      pillThemeWrapper.classList.replace('mr-2', 'mr-0');
      pillThemeWrapper.classList.add('pointer-events-none');
    }

    // Open dropdown
    if (dropdownMenu) {
      dropdownMenu.classList.remove('opacity-0', 'translate-y-[-10px]', 'pointer-events-none', 'scale-95');
      dropdownMenu.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto', 'scale-100');
    }

    if (menuToggleBtn) {
      menuToggleBtn.setAttribute('aria-expanded', 'true');
    }
  };

  const closeMenu = () => {
    isMenuOpen = false;

    // Toggle active state in toggle button text and icon
    if (menuStateClosed && menuStateOpen) {
      menuStateClosed.classList.remove('hidden');
      menuStateOpen.classList.add('hidden');
    }

    // Show theme toggle in pill with smooth transitions
    if (pillThemeWrapper) {
      pillThemeWrapper.classList.replace('w-0', 'w-8');
      pillThemeWrapper.classList.replace('opacity-0', 'opacity-100');
      pillThemeWrapper.classList.replace('scale-0', 'scale-100');
      pillThemeWrapper.classList.replace('mr-0', 'mr-2');
      pillThemeWrapper.classList.remove('pointer-events-none');
    }

    // Close dropdown
    if (dropdownMenu) {
      dropdownMenu.classList.add('opacity-0', 'translate-y-[-10px]', 'pointer-events-none', 'scale-95');
      dropdownMenu.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto', 'scale-100');
    }

    if (menuToggleBtn) {
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    }
  };

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isMenuOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  // Search State
  let isSearchOpen = false;

  const openSearch = () => {
    // Close menu if open
    if (isMenuOpen) {
      closeMenu();
    }
    isSearchOpen = true;

    // Hide control pill
    if (controlPill) {
      controlPill.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
      controlPill.classList.remove('opacity-100', 'scale-100');
    }

    // Show search pill
    if (searchPill) {
      searchPill.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
      searchPill.classList.add('opacity-100', 'scale-100', 'pointer-events-auto', 'active');
    }

    // Auto-focus input
    if (searchInput) {
      setTimeout(() => {
        searchInput.focus();
      }, 150);
    }
  };

  const closeSearch = () => {
    isSearchOpen = false;

    // Hide search pill
    if (searchPill) {
      searchPill.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
      searchPill.classList.remove('opacity-100', 'scale-100', 'pointer-events-auto');
    }

    // Show control pill
    if (controlPill) {
      controlPill.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
      controlPill.classList.add('opacity-100', 'scale-100');
    }

    // Clear text input
    if (searchInput) {
      searchInput.value = '';
    }
  };

  if (openSearchBtn) {
    openSearchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openSearch();
    });
  }

  if (closeSearchBtn) {
    closeSearchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeSearch();
    });
  }

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    // Menu outside click check
    if (isMenuOpen && dropdownMenu && menuToggleBtn) {
      const isClickInsideMenu = dropdownMenu.contains(e.target);
      const isClickInsideToggle = menuToggleBtn.contains(e.target);

      if (!isClickInsideMenu && !isClickInsideToggle) {
        closeMenu();
      }
    }

    // Search outside click check
    if (isSearchOpen && searchPill && openSearchBtn) {
      const isClickInsideSearch = searchPill.contains(e.target);
      const isClickInsideOpenBtn = openSearchBtn.contains(e.target);

      if (!isClickInsideSearch && !isClickInsideOpenBtn) {
        closeSearch();
      }
    }
  });

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isSearchOpen) {
        closeSearch();
      } else if (isMenuOpen) {
        closeMenu();
      }
    }
  });

  // --- Scroll-driven Hero Cards Fanning Animation ---
  const scrollContainer = document.getElementById('hero-scroll-container');
  const textBlock = document.getElementById('hero-text-block');

  const cardData = [
    { id: 'collage-card-1', r0: -12, r1: 0, dx: -35, dy: -35, s0: 1.3, s1: 1.0 },
    { id: 'collage-card-2', r0: 0, r1: 0, dx: -43, dy: -20, s0: 1.3, s1: 1.0 },
    { id: 'collage-card-3', r0: -20, r1: 0, dx: -42, dy: 36, s0: 1.3, s1: 1.0 },
    { id: 'collage-card-4', r0: 8, r1: 0, dx: -32, dy: 38, s0: 1.3, s1: 1.0 },
    { id: 'collage-card-5', r0: 0, r1: 0, dx: 1, dy: -38, s0: 1.3, s1: 1.0 },
    { id: 'collage-card-6', r0: -60, r1: 0, dx: 45, dy: -33, s0: 1.3, s1: 1.0 },
    { id: 'collage-card-7', r0: 0, r1: 0, dx: 32, dy: 45, s0: 1.3, s1: 1.0 },
    { id: 'collage-card-8', r0: 12, r1: 0, dx: 40, dy: 26, s0: 1.3, s1: 1.0 }
  ];

  const cards = cardData.map(data => ({
    el: document.getElementById(data.id),
    ...data
  })).filter(c => c.el !== null);

  const handleScroll = () => {
    if (!scrollContainer) return;

    const containerRect = scrollContainer.getBoundingClientRect();
    const containerTop = window.scrollY + containerRect.top;
    const containerHeight = scrollContainer.scrollHeight;
    const viewportHeight = window.innerHeight;

    // Total scrollable range of the track is containerHeight - viewportHeight.
    const startScroll = containerTop;
    const scrollRange = containerHeight - viewportHeight;

    let progress = 0;
    if (window.scrollY > startScroll && scrollRange > 0) {
      progress = (window.scrollY - startScroll) / scrollRange;
    }
    progress = Math.max(0, Math.min(1, progress));

    // Custom quadratic/cubic ease-out curve for cards fanning out organically
    const easedProgress = 1 - Math.pow(1 - progress, 2.5);

    // Apply translations, rotations and scales to the cards
    cards.forEach((card) => {
      const currDx = card.dx * easedProgress;
      const currDy = card.dy * easedProgress;
      const currR = card.r0 + (card.r1 - card.r0) * easedProgress;
      const currS = card.s0 + (card.s1 - card.s0) * easedProgress;

      card.el.style.setProperty('--curr-dx', `${currDx}vw`);
      card.el.style.setProperty('--curr-dy', `${currDy}vh`);
      card.el.style.setProperty('--curr-r', `${currR}deg`);
      card.el.style.setProperty('--curr-s', currS);
    });

    // Update central text block visibility and scale
    // Text starts fanning in after progress > 0.15 and reaches full visibility at progress = 0.8
    let textProgress = 0;
    if (progress > 0.15) {
      textProgress = (progress - 0.15) / 0.65;
    }
    textProgress = Math.max(0, Math.min(1, textProgress));

    if (textBlock) {
      textBlock.style.opacity = textProgress;
      const textScale = 0.85 + 0.15 * textProgress;
      textBlock.style.transform = `scale(${textScale})`;

      if (textProgress > 0) {
        textBlock.classList.remove('pointer-events-none');
        textBlock.classList.add('pointer-events-auto');
      } else {
        textBlock.classList.add('pointer-events-none');
        textBlock.classList.remove('pointer-events-auto');
      }
    }
  };

  // Attach handlerssubscribe-btn
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll);

  // Smooth scroll to counter
  const counterLink = document.querySelector('a[href="#counter"]');
  if (counterLink) {
    counterLink.addEventListener('click', (e) => {
      e.preventDefault();
      const counterSection = document.getElementById('counter');
      if (counterSection) {
        counterSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // --- Obsessing Over Section - Click & Drag and Swipe Slider ---
  const obsessingSlider = document.getElementById('obsessing-slider');
  const obsessingPrevBtn = document.getElementById('obsessing-prev');
  const obsessingNextBtn = document.getElementById('obsessing-next');

  if (obsessingSlider) {
    let isDown = false;
    let startX;
    let scrollLeftVal;
    let isDragging = false;
    let dragThreshold = 6; // px threshold to differentiate drag vs click

    // Mouse Down
    obsessingSlider.addEventListener('mousedown', (e) => {
      isDown = true;
      isDragging = false;
      obsessingSlider.classList.add('grabbing');
      obsessingSlider.style.scrollSnapType = 'none'; // Disable snap to make drag smooth
      startX = e.pageX - obsessingSlider.offsetLeft;
      scrollLeftVal = obsessingSlider.scrollLeft;
    });

    // Mouse Leave
    obsessingSlider.addEventListener('mouseleave', () => {
      if (isDown) {
        isDown = false;
        obsessingSlider.classList.remove('grabbing');
        obsessingSlider.style.scrollSnapType = 'x mandatory'; // Restore snap
      }
    });

    // Mouse Up
    obsessingSlider.addEventListener('mouseup', () => {
      isDown = false;
      obsessingSlider.classList.remove('grabbing');
      obsessingSlider.style.scrollSnapType = 'x mandatory'; // Restore snap
    });

    // Mouse Move
    obsessingSlider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - obsessingSlider.offsetLeft;
      const walk = (x - startX) * 1.5; // Drag speed multiplier

      if (Math.abs(x - startX) > dragThreshold) {
        isDragging = true;
      }

      obsessingSlider.scrollLeft = scrollLeftVal - walk;
    });

    // Capture Phase Click Interceptor:
    // If we were dragging, prevent any clicks on links or buttons inside the cards
    obsessingSlider.addEventListener('click', (e) => {
      if (isDragging) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    // --- Smooth Mouse Wheel Scroll on Hover ---
    let targetScrollLeft = obsessingSlider.scrollLeft;
    let isAnimating = false;
    let wheelTimeout;

    const smoothScroll = () => {
      const current = obsessingSlider.scrollLeft;
      const diff = targetScrollLeft - current;
      if (Math.abs(diff) < 0.5) {
        obsessingSlider.scrollLeft = targetScrollLeft;
        isAnimating = false;
        return;
      }
      obsessingSlider.scrollLeft = current + diff * 0.15;
      requestAnimationFrame(smoothScroll);
    };

    obsessingSlider.addEventListener('wheel', (e) => {
      // Only intercept vertical wheel scroll to scroll horizontally
      if (e.deltaY !== 0) {
        e.preventDefault();

        // Temporarily disable snap during wheel scroll to avoid fighting the animation
        obsessingSlider.style.scrollSnapType = 'none';

        const maxScroll = obsessingSlider.scrollWidth - obsessingSlider.clientWidth;
        targetScrollLeft = Math.max(0, Math.min(maxScroll, targetScrollLeft + e.deltaY * 1.5));

        if (!isAnimating) {
          isAnimating = true;
          smoothScroll();
        }

        // Debounce restoring scroll snap when scrolling stops
        clearTimeout(wheelTimeout);
        wheelTimeout = setTimeout(() => {
          obsessingSlider.style.scrollSnapType = 'x mandatory';
          isAnimating = false;
        }, 200);
      }
    }, { passive: false });

    // Sync targetScrollLeft with manual scrolls (buttons, drags, swipes)
    obsessingSlider.addEventListener('scroll', () => {
      if (!isAnimating) {
        targetScrollLeft = obsessingSlider.scrollLeft;
      }
    });

    // Prev / Next Buttons scrolling logic
    if (obsessingPrevBtn && obsessingNextBtn) {
      const getScrollStep = () => {
        const firstCard = obsessingSlider.querySelector('.obsessing-card');
        if (firstCard) {
          // Card width + gap (approx 24px)
          return firstCard.offsetWidth + 24;
        }
        return obsessingSlider.offsetWidth * 0.8;
      };

      obsessingPrevBtn.addEventListener('click', () => {
        obsessingSlider.scrollBy({
          left: -getScrollStep(),
          behavior: 'smooth'
        });
      });

      obsessingNextBtn.addEventListener('click', () => {
        obsessingSlider.scrollBy({
          left: getScrollStep(),
          behavior: 'smooth'
        });
      });

      // Update prev/next button visibility states at scroll limits
      const updateButtonStates = () => {
        const maxScroll = obsessingSlider.scrollWidth - obsessingSlider.clientWidth;


      };

      // Listen to scroll events to update button states
      obsessingSlider.addEventListener('scroll', updateButtonStates);

      // Initial check (give layout a moment to finalize)
      setTimeout(updateButtonStates, 150);
    }
  }

  // --- Footer Email Subscription Form Interactivity ---
  const footerForm = document.getElementById('footer-subscribe-form');
  const subscribeEmail = document.getElementById('subscribe-email');
  const subscribeSuccess = document.getElementById('subscribe-success');
  const subscribeSuccessClose = document.getElementById('subscribe-success-close');

  if (footerForm && subscribeSuccess) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = subscribeEmail ? subscribeEmail.value.trim() : '';
      if (email) {
        subscribeSuccess.classList.remove('opacity-0', 'pointer-events-none');
        subscribeSuccess.classList.add('opacity-100', 'pointer-events-auto');
      }
    });
  }

  if (subscribeSuccessClose && subscribeSuccess) {
    subscribeSuccessClose.addEventListener('click', (e) => {
      e.stopPropagation();
      subscribeSuccess.classList.add('opacity-0', 'pointer-events-none');
      subscribeSuccess.classList.remove('opacity-100', 'pointer-events-auto');
      if (subscribeEmail) {
        subscribeEmail.value = '';
      }
    });
  }

  // Initialize state
  handleScroll();
});
