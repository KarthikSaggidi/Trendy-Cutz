function initGallery() {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const galleryGrid =
        document.getElementById("galleryGrid");

    const galleryFilters =
        document.querySelectorAll(".gallery-filter");

    const galleryItems =
        document.querySelectorAll(".gallery-item");

    const lightbox =
        document.getElementById("galleryLightbox");

    const lightboxImage =
        document.getElementById("galleryLightboxImage");

    const lightboxCategory =
        document.getElementById("galleryLightboxCategory");

    const lightboxTitle =
        document.getElementById("galleryLightboxTitle");

    const lightboxClose =
        document.getElementById("galleryLightboxClose");

    const lightboxBackdrop =
        document.querySelector(".gallery-lightbox-backdrop");

    const previousButton =
        document.getElementById("galleryLightboxPrev");

    const nextButton =
        document.getElementById("galleryLightboxNext");

    const currentNumber =
        document.getElementById("galleryCurrentNumber");

    const totalNumber =
        document.getElementById("galleryTotalNumber");


    /* =====================================================
       CHECK GALLERY
    ===================================================== */

    if (!galleryGrid) {

        console.error(
            "Gallery grid not found"
        );

        return;

    }


    if (!galleryItems.length) {

        console.error(
            "Gallery items not found"
        );

        return;

    }


    /* =====================================================
       VARIABLES
    ===================================================== */

    let visibleItems =
        Array.from(galleryItems);

    let currentIndex = 0;

    let filterTimeout = null;


    /* =====================================================
       FORMAT NUMBER
    ===================================================== */

    function formatNumber(number) {

        return String(number).padStart(2, "0");

    }


    /* =====================================================
       UPDATE TOTAL NUMBER
    ===================================================== */

    function updateTotalNumber() {

        if (totalNumber) {

            totalNumber.textContent =
                formatNumber(visibleItems.length);

        }

    }


    updateTotalNumber();


    /* =====================================================
       GALLERY FILTERING
    ===================================================== */

    galleryFilters.forEach(filterButton => {

        filterButton.addEventListener("click", () => {

            const selectedFilter =
                filterButton.dataset.filter;


            /* =============================================
               UPDATE ACTIVE FILTER
            ============================================= */

            galleryFilters.forEach(button => {

                button.classList.remove("active");

            });


            filterButton.classList.add("active");


            /* =============================================
               CLEAR PREVIOUS TIMEOUT
            ============================================= */

            clearTimeout(filterTimeout);


            /* =============================================
               FILTER ITEMS
            ============================================= */

            galleryItems.forEach(item => {

                const categories =
                    item.dataset.category
                        .split(" ");


                const shouldShow =

                    selectedFilter === "all" ||

                    categories.includes(
                        selectedFilter
                    );


                if (shouldShow) {

                    item.classList.remove(
                        "hidden"
                    );


                    requestAnimationFrame(() => {

                        item.classList.remove(
                            "filter-out"
                        );

                    });


                } else {

                    item.classList.add(
                        "filter-out"
                    );


                    filterTimeout =
                        setTimeout(() => {

                            item.classList.add(
                                "hidden"
                            );

                        }, 350);

                }

            });


            /* =============================================
               UPDATE VISIBLE ITEMS
            ============================================= */

            setTimeout(() => {

                visibleItems =
                    Array
                        .from(galleryItems)
                        .filter(item => {

                            const categories =
                                item.dataset.category
                                    .split(" ");


                            return (

                                selectedFilter === "all" ||

                                categories.includes(
                                    selectedFilter
                                )

                            );

                        });


                updateTotalNumber();

            }, 400);

        });

    });


    /* =====================================================
       GET ITEM INFORMATION
    ===================================================== */

    function getGalleryItemInformation(item) {

        const image =
            item.querySelector("img");

        const category =
            item.querySelector(
                ".gallery-item-content span"
            );

        const title =
            item.querySelector(
                ".gallery-item-content h3"
            );


        return {

            imageSource:
                image
                    ? image.src
                    : "",

            imageAlt:
                image
                    ? image.alt
                    : "",

            category:
                category
                    ? category.textContent.trim()
                    : "",

            title:
                title
                    ? title.textContent.trim()
                    : ""

        };

    }


    /* =====================================================
       UPDATE LIGHTBOX
    ===================================================== */

    function updateLightbox() {

        if (!visibleItems.length) {

            return;

        }


        const currentItem =
            visibleItems[currentIndex];


        const information =
            getGalleryItemInformation(
                currentItem
            );


        /* =============================================
           IMAGE TRANSITION
        ============================================= */

        if (lightboxImage) {

            lightboxImage.classList.add(
                "changing"
            );


            setTimeout(() => {

                lightboxImage.src =
                    information.imageSource;

                lightboxImage.alt =
                    information.imageAlt;


                lightboxImage.classList.remove(
                    "changing"
                );

            }, 150);

        }


        /* =============================================
           INFORMATION
        ============================================= */

        if (lightboxCategory) {

            lightboxCategory.textContent =
                information.category;

        }


        if (lightboxTitle) {

            lightboxTitle.textContent =
                information.title;

        }


        /* =============================================
           COUNTER
        ============================================= */

        if (currentNumber) {

            currentNumber.textContent =
                formatNumber(
                    currentIndex + 1
                );

        }


        updateTotalNumber();

    }


    /* =====================================================
       OPEN LIGHTBOX
    ===================================================== */

    function openLightbox(item) {

        if (!lightbox) {

            return;

        }


        currentIndex =
            visibleItems.indexOf(item);


        if (currentIndex === -1) {

            currentIndex = 0;

        }


        updateLightbox();


        lightbox.classList.add(
            "active"
        );


        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "gallery-lightbox-open"
        );

    }


    /* =====================================================
       CLOSE LIGHTBOX
    ===================================================== */

    function closeLightbox() {

        if (!lightbox) {

            return;

        }


        lightbox.classList.remove(
            "active"
        );


        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "gallery-lightbox-open"
        );

    }


    /* =====================================================
       PREVIOUS IMAGE
    ===================================================== */

    function showPreviousImage() {

        if (!visibleItems.length) {

            return;

        }


        currentIndex--;


        if (currentIndex < 0) {

            currentIndex =
                visibleItems.length - 1;

        }


        updateLightbox();

    }


    /* =====================================================
       NEXT IMAGE
    ===================================================== */

    function showNextImage() {

        if (!visibleItems.length) {

            return;

        }


        currentIndex++;


        if (
            currentIndex >=
            visibleItems.length
        ) {

            currentIndex = 0;

        }


        updateLightbox();

    }


    /* =====================================================
       OPEN IMAGE WHEN ITEM CLICKED
    ===================================================== */

    galleryItems.forEach(item => {

        item.addEventListener("click", event => {

            event.preventDefault();

            openLightbox(item);

        });

    });


    /* =====================================================
       CLOSE BUTTON
    ===================================================== */

    if (lightboxClose) {

        lightboxClose.addEventListener(
            "click",
            closeLightbox
        );

    }


    /* =====================================================
       CLOSE WHEN BACKDROP CLICKED
    ===================================================== */

    if (lightboxBackdrop) {

        lightboxBackdrop.addEventListener(
            "click",
            closeLightbox
        );

    }


    /* =====================================================
       PREVIOUS BUTTON
    ===================================================== */

    if (previousButton) {

        previousButton.addEventListener(
            "click",
            event => {

                event.preventDefault();

                event.stopPropagation();

                showPreviousImage();

            }
        );

    }


    /* =====================================================
       NEXT BUTTON
    ===================================================== */

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            event => {

                event.preventDefault();

                event.stopPropagation();

                showNextImage();

            }
        );

    }


    /* =====================================================
       KEYBOARD CONTROLS
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                !lightbox ||
                !lightbox.classList.contains(
                    "active"
                )
            ) {

                return;

            }


            if (event.key === "Escape") {

                closeLightbox();

            }


            if (event.key === "ArrowLeft") {

                showPreviousImage();

            }


            if (event.key === "ArrowRight") {

                showNextImage();

            }

        }
    );


    /* =====================================================
       MOBILE SWIPE
    ===================================================== */

    let touchStartX = 0;

    let touchEndX = 0;


    if (lightbox) {

        lightbox.addEventListener(
            "touchstart",
            event => {

                touchStartX =
                    event.changedTouches[0]
                        .screenX;

            },
            {
                passive: true
            }
        );


        lightbox.addEventListener(
            "touchend",
            event => {

                touchEndX =
                    event.changedTouches[0]
                        .screenX;


                handleSwipe();

            },
            {
                passive: true
            }
        );

    }


    /* =====================================================
       HANDLE MOBILE SWIPE
    ===================================================== */

    function handleSwipe() {

        const swipeDistance =
            touchEndX - touchStartX;


        const minimumSwipeDistance =
            50;


        if (
            swipeDistance >
            minimumSwipeDistance
        ) {

            showPreviousImage();

        }


        if (
            swipeDistance <
            -minimumSwipeDistance
        ) {

            showNextImage();

        }

    }


    console.log(
        "Gallery initialized successfully"
    );

}