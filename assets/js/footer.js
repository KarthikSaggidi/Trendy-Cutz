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


    const salonStatus =
        document.getElementById(
            "footerSalonStatus"
        );


    const salonStatusDot =
        document.getElementById(
            "footerStatusDot"
        );


    const salonStatusText =
        document.getElementById(
            "footerStatusText"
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
       SALON OPENING HOURS

       JavaScript getDay():

       Sunday    = 0
       Monday    = 1
       Tuesday   = 2
       Wednesday = 3
       Thursday  = 4
       Friday    = 5
       Saturday  = 6
    ===================================================== */

    const salonOpeningHours = {

        0: {
            open: 9,
            close: 21
        },

        1: {
            open: 10,
            close: 21
        },

        2: null,

        3: {
            open: 10,
            close: 21
        },

        4: {
            open: 10,
            close: 21
        },

        5: {
            open: 10,
            close: 21
        },

        6: {
            open: 9,
            close: 22
        }

    };



    /* =====================================================
       FORMAT TIME
    ===================================================== */

    function formatSalonTime(hour) {

        const date =
            new Date();


        date.setHours(
            hour,
            0,
            0,
            0
        );


        return date.toLocaleTimeString(
            "en-IN",
            {

                hour: "numeric",

                minute: "2-digit",

                hour12: true

            }
        );

    }



    /* =====================================================
       UPDATE SALON STATUS
    ===================================================== */

    function updateSalonStatus() {


        if (
            !salonStatus ||
            !salonStatusText
        ) {

            return;

        }


        const now =
            new Date();


        const currentDay =
            now.getDay();


        const currentHour =
            now.getHours();


        const currentMinutes =
            now.getMinutes();


        const currentTime =
            currentHour +
            currentMinutes / 60;


        const todayHours =
            salonOpeningHours[
                currentDay
            ];



        /* =================================================
           TUESDAY / WEEKLY HOLIDAY
        ================================================= */

        if (!todayHours) {


            salonStatus.classList.remove(
                "is-open"
            );


            salonStatus.classList.remove(
                "is-closed-now"
            );


            salonStatus.classList.add(
                "is-closed"
            );


            salonStatusText.textContent =
                "Closed Today";


            if (salonStatusDot) {

                salonStatusDot.setAttribute(
                    "aria-label",
                    "Salon closed today"
                );

            }


            return;

        }



        /* =================================================
           SALON IS CURRENTLY OPEN
        ================================================= */

        if (
            currentTime >=
                todayHours.open &&

            currentTime <
                todayHours.close
        ) {


            salonStatus.classList.remove(
                "is-closed"
            );


            salonStatus.classList.remove(
                "is-closed-now"
            );


            salonStatus.classList.add(
                "is-open"
            );


            salonStatusText.textContent =
                "Open Now";


            if (salonStatusDot) {

                salonStatusDot.setAttribute(
                    "aria-label",
                    "Salon is currently open"
                );

            }


            return;

        }



        /* =================================================
           SALON IS CURRENTLY CLOSED
        ================================================= */

        salonStatus.classList.remove(
            "is-open"
        );


        salonStatus.classList.remove(
            "is-closed"
        );


        salonStatus.classList.add(
            "is-closed-now"
        );


        /*
           BEFORE OPENING TIME
        */

        if (
            currentTime <
            todayHours.open
        ) {


            salonStatusText.textContent =

                `Opens Today at ${

                    formatSalonTime(
                        todayHours.open
                    )

                }`;


        } else {


            /*
               AFTER CLOSING TIME
            */

            salonStatusText.textContent =
                "Closed Now";

        }


        if (salonStatusDot) {

            salonStatusDot.setAttribute(
                "aria-label",
                "Salon is currently closed"
            );

        }


    }



    /* =====================================================
       INITIAL SALON STATUS CHECK
    ===================================================== */

    updateSalonStatus();



    /* =====================================================
       AUTOMATIC STATUS UPDATE

       Checks every 60 seconds so the status changes
       automatically when the salon opens or closes.
    ===================================================== */

    const salonStatusInterval =
        setInterval(

            updateSalonStatus,

            60000

        );



    /* =====================================================
       UPDATE STATUS WHEN USER RETURNS TO TAB
    ===================================================== */

    document.addEventListener(

        "visibilitychange",

        () => {


            if (
                document.visibilityState ===
                "visible"
            ) {

                updateSalonStatus();

            }


        }

    );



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