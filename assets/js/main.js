document.addEventListener("DOMContentLoaded", async () => {

    /* =====================================================
       LOAD DYNAMIC SECTION
    ===================================================== */
    async function loadSection(elementId, filePath) {
        const element = document.getElementById(elementId);
        if (!element) {
            console.warn(`Element #${elementId} not found`);
            return false;
        }

        try {
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error(`Failed to load ${filePath}: ${response.status}`);
            }
            const html = await response.text();
            element.innerHTML = html;
            console.log(`${filePath} loaded successfully`);
            return true;
        } catch (error) {
            console.error(`Error loading ${filePath}:`, error);
            return false;
        }
    }

    /* =====================================================
       LOAD ALL DYNAMIC SECTIONS
    ===================================================== */
    const [galleryLoaded, footerLoaded, bookingLoaded] = await Promise.all([
        loadSection("gallery-section", "sections/gallery.html"),
        loadSection("footer-section", "sections/footer.html"),
        loadSection("booking-section", "sections/booking.html")
    ]);

    /* =====================================================
       INITIALIZE SERVICES
    ===================================================== */
    if (typeof initServices === "function") {
        initServices();
    }

    /* =====================================================
       INITIALIZE OFFERS
    ===================================================== */
    if (typeof initOffers === "function") {
        initOffers();
    }

    /* =====================================================
       INITIALIZE GALLERY
    ===================================================== */
    if (galleryLoaded && typeof initGallery === "function") {
        initGallery();
    }

    /* =====================================================
       INITIALIZE CTA
    ===================================================== */
    if (typeof initCTA === "function") {
        initCTA();
    }

    /* =====================================================
       INITIALIZE FOOTER
    ===================================================== */
    if (footerLoaded && typeof initFooter === "function") {
        initFooter();
    }

    /* =====================================================
       INITIALIZE BOOKING
    ===================================================== */
    if (bookingLoaded && typeof initBooking === "function") {
        initBooking();
    }

    /* =====================================================
       WAIT UNTIL CARDS ARE GENERATED
    ===================================================== */
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            initializeCardSlider({
                sliderId: "servicesGrid",
                previousButtonId: "servicesPrevButton",
                nextButtonId: "servicesNextButton"
            });

            initializeCardSlider({
                sliderId: "offersGrid",
                previousButtonId: "offersPrevButton",
                nextButtonId: "offersNextButton"
            });
        });
    });

    /* =====================================================
       WEBSITE FUNCTIONS
    ===================================================== */
    initializeSmoothScroll();
    initializeActiveNavigation();
});

/* =====================================================
   CARD SLIDER
===================================================== */
function initializeCardSlider({ sliderId, previousButtonId, nextButtonId }) {
    const slider = document.getElementById(sliderId);
    const previousButton = document.getElementById(previousButtonId);
    const nextButton = document.getElementById(nextButtonId);

    if (!slider) {
        console.error(`Slider #${sliderId} not found`);
        return;
    }

    if (slider.dataset.sliderInitialized === "true") {
        return;
    }
    slider.dataset.sliderInitialized = "true";

    let autoScrollPaused = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartScrollLeft = 0;
    let resumeTimeout = null;

    /* =====================================================
       GET CARD DISTANCE
    ===================================================== */
    function getCardDistance() {
        const firstCard = slider.firstElementChild;
        if (!firstCard) {
            return 320;
        }
        const cardWidth = firstCard.getBoundingClientRect().width;
        const sliderStyle = window.getComputedStyle(slider);
        const gap = parseFloat(sliderStyle.gap) || 16;
        return cardWidth + gap;
    }

    /* =====================================================
       PAUSE AUTO SCROLL
    ===================================================== */
    function pauseAutoScroll(duration = 2500) {
        autoScrollPaused = true;
        clearTimeout(resumeTimeout);
        resumeTimeout = setTimeout(() => {
            autoScrollPaused = false;
        }, duration);
    }

    /* =====================================================
       MOVE SLIDER
    ===================================================== */
    function moveSlider(direction) {
        pauseAutoScroll(3000);
        const distance = getCardDistance();
        const currentPosition = slider.scrollLeft;
        const maximumPosition = slider.scrollWidth - slider.clientWidth;

        if (direction === 1) {
            if (currentPosition >= maximumPosition - 5) {
                slider.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                slider.scrollTo({ left: currentPosition + distance, behavior: "smooth" });
            }
        }

        if (direction === -1) {
            if (currentPosition <= 5) {
                slider.scrollTo({ left: maximumPosition, behavior: "smooth" });
            } else {
                slider.scrollTo({ left: currentPosition - distance, behavior: "smooth" });
            }
        }
    }

    /* =====================================================
       PREVIOUS BUTTON
    ===================================================== */
    if (previousButton) {
        previousButton.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            moveSlider(-1);
        });
    }

    /* =====================================================
       NEXT BUTTON
    ===================================================== */
    if (nextButton) {
        nextButton.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();
            moveSlider(1);
        });
    }

    /* =====================================================
       CONTINUOUS AUTO SCROLL
    ===================================================== */
    function autoScroll() {
        if (!autoScrollPaused && !isDragging && slider.scrollWidth > slider.clientWidth) {
            const maximumPosition = slider.scrollWidth - slider.clientWidth;
            if (slider.scrollLeft >= maximumPosition - 1) {
                slider.scrollLeft = 0;
            } else {
                slider.scrollLeft += 0.35;
            }
        }
        requestAnimationFrame(autoScroll);
    }

    /* =====================================================
       HOVER
    ===================================================== */
    slider.addEventListener("mouseenter", () => {
        autoScrollPaused = true;
        clearTimeout(resumeTimeout);
    });

    slider.addEventListener("mouseleave", () => {
        if (!isDragging) {
            autoScrollPaused = false;
        }
    });

    /* =====================================================
       MOUSE DRAG
    ===================================================== */
    slider.addEventListener("mousedown", event => {
        if (event.target.closest("button, a")) {
            return;
        }
        isDragging = true;
        autoScrollPaused = true;
        dragStartX = event.clientX;
        dragStartScrollLeft = slider.scrollLeft;
        slider.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", event => {
        if (!isDragging) return;
        event.preventDefault();
        const movement = event.clientX - dragStartX;
        slider.scrollLeft = dragStartScrollLeft - movement * 1.3;
    });

    window.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        slider.classList.remove("is-dragging");
        pauseAutoScroll(2000);
    });

    /* =====================================================
       TOUCH
    ===================================================== */
    slider.addEventListener("touchstart", () => {
        autoScrollPaused = true;
        clearTimeout(resumeTimeout);
    }, { passive: true });

    slider.addEventListener("touchend", () => {
        pauseAutoScroll(2000);
    }, { passive: true });

    requestAnimationFrame(autoScroll);
}

/* =====================================================
   SMOOTH SCROLL
===================================================== */
function initializeSmoothScroll() {
    document.addEventListener("click", event => {
        const link = event.target.closest('a[href^="#"]');
        if (!link || link.hasAttribute("data-open-booking")) return;

        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();

        const navbar = document.getElementById("navbar");
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    });
}

/* =====================================================
   ACTIVE NAVIGATION
===================================================== */
function initializeActiveNavigation() {
    const navigationLinks = document.querySelectorAll(".desktop-navigation .nav-link");
    if (!navigationLinks.length) return;

    function updateActiveNavigation() {
        const sections = document.querySelectorAll("main section[id]");
        let currentSection = "home";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 180;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSection = section.id;
            }
        });

        navigationLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNavigation, { passive: true });
    updateActiveNavigation();
}