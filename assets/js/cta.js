/* =====================================================
   TRENDY CUTZ CTA
===================================================== */

function initCTA() {

    const ctaSection =
        document.querySelector(".cta-section");

    const openBookingButton =
        document.getElementById("openBookingButton");


    if (!ctaSection) {

        console.error("CTA section not found");

        return;

    }


    /* =====================================================
       ENTRANCE ANIMATION
    ===================================================== */

    const ctaObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        ctaSection.classList.add(
                            "cta-visible"
                        );

                        ctaObserver.unobserve(
                            ctaSection
                        );

                    }

                });

            },

            {
                threshold: 0.2
            }

        );


    ctaObserver.observe(ctaSection);



    /* =====================================================
       BOOKING BUTTON
    ===================================================== */

    if (openBookingButton) {

        openBookingButton.addEventListener(
            "click",
            () => {

                /*
                 ============================================
                 BOOKING MODAL CONNECTION
                 ============================================

                 We will create openBookingModal()
                 when we build booking.js.

                */

                if (
                    typeof openBookingModal ===
                    "function"
                ) {

                    openBookingModal();

                } else {

                    console.log(
                        "Booking modal will be connected next."
                    );

                }

            }
        );

    }


    console.log(
        "CTA initialized successfully"
    );

}