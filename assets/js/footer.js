/* =====================================================
   TRENDY CUTZ
   PREMIUM FOOTER
===================================================== */


function initFooter() {


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const footer =
        document.getElementById(
            "footer"
        );


    const currentYearElement =
        document.getElementById(
            "footerCurrentYear"
        );


    const backToTopButton =
        document.getElementById(
            "footerBackToTop"
        );



    /* =====================================================
       CHECK FOOTER
    ===================================================== */

    if (!footer) {

        console.warn(
            "Footer not found."
        );

        return;

    }



    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    if (currentYearElement) {

        currentYearElement.textContent =
            new Date().getFullYear();

    }



    /* =====================================================
       BACK TO TOP BUTTON
    ===================================================== */

    if (backToTopButton) {


        /* =================================================
           UPDATE BUTTON VISIBILITY
        ================================================= */

        function updateBackToTopButton() {


            if (window.scrollY > 600) {


                backToTopButton.classList.add(
                    "visible"
                );


            } else {


                backToTopButton.classList.remove(
                    "visible"
                );


            }


        }



        /* =================================================
           SCROLL EVENT
        ================================================= */

        window.addEventListener(

            "scroll",

            updateBackToTopButton,

            {

                passive: true

            }

        );



        /* =================================================
           BUTTON CLICK
        ================================================= */

        backToTopButton.addEventListener(

            "click",

            () => {


                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });


            }

        );



        /* =================================================
           INITIAL CHECK
        ================================================= */

        updateBackToTopButton();


    }



    /* =====================================================
       FOOTER BOOKING BUTTONS

       The actual popup opening is handled by booking.js.

       This section only verifies the buttons are available.
    ===================================================== */

    const bookingButtons =

        footer.querySelectorAll(
            "[data-open-booking]"
        );


    bookingButtons.forEach(button => {


        button.setAttribute(
            "aria-haspopup",
            "dialog"
        );


    });



    /* =====================================================
       FOOTER SMOOTH LINKS

       These links scroll to the correct website sections.

       Booking buttons are ignored because booking.js
       controls them.
    ===================================================== */

    const footerLinks =

        footer.querySelectorAll(
            'a[href^="#"]'
        );


    footerLinks.forEach(link => {


        link.addEventListener(

            "click",

            event => {


                /* =========================================
                   IGNORE BOOKING BUTTONS
                ========================================= */

                if (

                    link.hasAttribute(
                        "data-open-booking"
                    )

                ) {

                    return;

                }



                const targetId =

                    link.getAttribute(
                        "href"
                    );



                if (

                    !targetId ||

                    targetId === "#"

                ) {

                    return;

                }



                const target =

                    document.querySelector(
                        targetId
                    );



                if (!target) {

                    return;

                }



                event.preventDefault();



                const navbar =

                    document.getElementById(
                        "navbar"
                    );



                const navbarHeight =

                    navbar

                        ? navbar.offsetHeight

                        : 0;



                const targetPosition =

                    target
                        .getBoundingClientRect()
                        .top +

                    window.scrollY -

                    navbarHeight;



                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });


            }

        );


    });



    /* =====================================================
       INITIALIZATION COMPLETE
    ===================================================== */

    console.log(
        "Footer initialized successfully."
    );


}