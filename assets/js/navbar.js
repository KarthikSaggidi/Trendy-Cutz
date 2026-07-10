const navbar = document.getElementById("navbar");
const mobileMenuButton = document.getElementById("mobileMenuButton");
const mobileNavigation = document.getElementById("mobileNavigation");
const mobileOverlay = document.getElementById("mobileOverlay");

// Grab all links that should close the menu (including regular links and the booking button)
const mobileCloseTriggers = document.querySelectorAll(".mobile-nav-link, .mobile-book-button, [data-open-booking]");

/* ==================================================
   NAVBAR SCROLL EFFECT
================================================== */
function handleNavbarScroll() {
    if (!navbar) return;
    
    if (window.scrollY > 30) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", handleNavbarScroll, { passive: true });
handleNavbarScroll();

/* ==================================================
   MOBILE MENU TOGGLE
================================================== */
function toggleMobileMenu() {
    if (!mobileNavigation || !mobileMenuButton) return;

    const menuIsOpen = mobileNavigation.classList.toggle("active");

    mobileMenuButton.classList.toggle("active", menuIsOpen);
    document.body.classList.toggle("menu-open", menuIsOpen);
    mobileMenuButton.setAttribute("aria-expanded", String(menuIsOpen));
}

if (mobileMenuButton) {
    mobileMenuButton.addEventListener("click", toggleMobileMenu);
}

/* ==================================================
   CLOSE MOBILE MENU
================================================== */
function closeMobileMenu() {
    if (!mobileNavigation || !mobileMenuButton) return;

    mobileNavigation.classList.remove("active");
    mobileMenuButton.classList.remove("active");
    document.body.classList.remove("menu-open");
    mobileMenuButton.setAttribute("aria-expanded", "false");
}

// Ensure clicking any navigation link OR the "Book Appointment" button closes the menu
mobileCloseTriggers.forEach((trigger) => {
    trigger.addEventListener("click", closeMobileMenu);
});

// Close menu when clicking the blurred overlay
if (mobileOverlay) {
    mobileOverlay.addEventListener("click", closeMobileMenu);
}

// Close menu automatically on larger screens if resized
window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
        closeMobileMenu();
    }
});

/* ==================================================
   CLOSE MENU WITH ESCAPE KEY
================================================== */
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        mobileNavigation && 
        mobileNavigation.classList.contains("active")
    ) {
        closeMobileMenu();
    }
});