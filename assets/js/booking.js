/* =====================================================
   TRENDY CUTZ
   PREMIUM BOOKING SYSTEM
   GOOGLE SHEETS INTEGRATION
===================================================== */

function initBooking() {

    /* =====================================================
       GOOGLE APPS SCRIPT WEB APP URL
    ===================================================== */

    const GOOGLE_SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycbwWpTwtDZ0t9LhVCLDtrmJj2aKkAdTFAq-bBIjL5frx24A2dSqTK_bCK7cHXWUOFqpw/exec";


    /* =====================================================
       DOM ELEMENTS
    ===================================================== */

    const modal =
        document.getElementById("bookingModal");

    const closeButton =
        document.getElementById("bookingModalClose");

    const form =
        document.getElementById("bookingForm");

    const servicesGrid =
        document.getElementById("bookingServicesGrid");

    const summaryContainer =
        document.getElementById("bookingSummaryServices");

    const totalPriceElement =
        document.getElementById("bookingTotalPrice");

    const totalDurationElement =
        document.getElementById("bookingTotalDuration");

    const timeInput =
        document.getElementById("bookingTime");

    const dateInput =
        document.getElementById("bookingDate");

    const nameInput =
        document.getElementById("bookingName");

    const phoneInput =
        document.getElementById("bookingPhone");

    const emailInput =
        document.getElementById("bookingEmail");

    const submitButton =
        form?.querySelector('button[type="submit"]');


    if (!modal) {

        console.error("Booking modal not found.");

        return;

    }


    if (!form) {

        console.error("Booking form not found.");

        return;

    }


    /* =====================================================
       BOOKING SERVICES
    ===================================================== */

    const bookingServices = [

        {
            id: "mens-haircut",
            name: "Men's Haircut",
            category: "hair",
            duration: 30,
            price: 250
        },

        {
            id: "womens-haircut",
            name: "Women's Haircut",
            category: "hair",
            duration: 45,
            price: 500
        },

        {
            id: "kids-haircut",
            name: "Kids Haircut",
            category: "hair",
            duration: 25,
            price: 200
        },

        {
            id: "hair-styling",
            name: "Hair Styling",
            category: "hair",
            duration: 35,
            price: 350
        },

        {
            id: "hair-wash",
            name: "Hair Wash",
            category: "hair",
            duration: 20,
            price: 200
        },

        {
            id: "beard-trim",
            name: "Beard Trim",
            category: "grooming",
            duration: 20,
            price: 150
        },

        {
            id: "beard-styling",
            name: "Beard Styling",
            category: "grooming",
            duration: 30,
            price: 250
        },

        {
            id: "clean-shave",
            name: "Clean Shave",
            category: "grooming",
            duration: 20,
            price: 180
        },

        {
            id: "facial-basic",
            name: "Basic Facial",
            category: "beauty",
            duration: 45,
            price: 700
        },

        {
            id: "facial-premium",
            name: "Premium Facial",
            category: "beauty",
            duration: 60,
            price: 1200
        },

        {
            id: "cleanup",
            name: "Face Cleanup",
            category: "beauty",
            duration: 35,
            price: 500
        },

        {
            id: "detan",
            name: "De-Tan Treatment",
            category: "beauty",
            duration: 40,
            price: 650
        },

        {
            id: "hair-colour",
            name: "Global Hair Colour",
            category: "colour",
            duration: 120,
            price: 2500
        },

        {
            id: "hair-highlights",
            name: "Hair Highlights",
            category: "colour",
            duration: 120,
            price: 2200
        },

        {
            id: "root-touchup",
            name: "Root Touch-Up",
            category: "colour",
            duration: 60,
            price: 900
        },

        {
            id: "hair-spa",
            name: "Hair Spa",
            category: "treatment",
            duration: 60,
            price: 1000
        },

        {
            id: "keratin-treatment",
            name: "Keratin Treatment",
            category: "treatment",
            duration: 180,
            price: 4500
        },

        {
            id: "smoothening",
            name: "Hair Smoothening",
            category: "treatment",
            duration: 180,
            price: 5000
        }

    ];


    /* =====================================================
       STATE
    ===================================================== */

    let selectedServices = [];

    let isSubmitting = false;


    /* =====================================================
       REAL-TIME NAME VALIDATION
    ===================================================== */

    if (nameInput) {

        nameInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value
                        .replace(
                            /[^a-zA-Z\s.'-]/g,
                            ""
                        )
                        .replace(
                            /\s{2,}/g,
                            " "
                        )
                        .slice(0, 50);

            }
        );

    }


    /* =====================================================
       REAL-TIME PHONE VALIDATION
    ===================================================== */

    if (phoneInput) {

        phoneInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

            }
        );


        phoneInput.addEventListener(
            "paste",
            function () {

                setTimeout(
                    () => {

                        this.value =
                            this.value
                                .replace(/\D/g, "")
                                .slice(0, 10);

                    },
                    0
                );

            }
        );

    }


    /* =====================================================
       OPEN BOOKING MODAL
    ===================================================== */

    function openBookingModal() {

        modal.classList.add("active");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "booking-modal-open"
        );

        setMinimumDate();

    }


    /* =====================================================
       CLOSE BOOKING MODAL
    ===================================================== */

    function closeBookingModal(force = false) {

        if (
            isSubmitting &&
            !force
        ) {
            return;
        }

        modal.classList.remove("active");

        modal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "booking-modal-open"
        );

    }


    window.openBookingModal =
        openBookingModal;

    window.closeBookingModal =
        closeBookingModal;


    /* =====================================================
       OPEN BOOKING BUTTONS
    ===================================================== */

    document.addEventListener(
        "click",
        event => {

            const trigger =
                event.target.closest(
                    '[data-open-booking], a[href="#booking"], a[href="#contact"]'
                );

            if (!trigger) {
                return;
            }

            event.preventDefault();

            openBookingModal();

        }
    );


    /* =====================================================
       CLOSE BUTTON
    ===================================================== */

    closeButton?.addEventListener(
        "click",
        () => closeBookingModal()
    );


    /* =====================================================
       CLOSE BACKDROP
    ===================================================== */

    modal.addEventListener(
        "click",
        event => {

            if (
                event.target.matches(
                    "[data-close-booking]"
                )
            ) {

                closeBookingModal();

            }

        }
    );


    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            const successPopup =
                document.getElementById(
                    "bookingSuccessPopup"
                );

            if (
                event.key === "Escape" &&
                successPopup?.classList.contains("active")
            ) {

                closeBookingSuccessPopup();

                return;

            }

            if (
                event.key === "Escape" &&
                modal.classList.contains("active")
            ) {

                closeBookingModal();

            }

        }
    );


    /* =====================================================
       SET MINIMUM DATE
    ===================================================== */

    function setMinimumDate() {

        if (!dateInput) {
            return;
        }

        const today =
            new Date();

        const year =
            today.getFullYear();

        const month =
            String(
                today.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                today.getDate()
            ).padStart(2, "0");

        dateInput.min =
            `${year}-${month}-${day}`;

    }


    /* =====================================================
       FORMAT PRICE
    ===================================================== */

    function formatPrice(price) {

        return new Intl.NumberFormat(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }
        ).format(price);

    }


    /* =====================================================
       FORMAT DURATION
    ===================================================== */

    function formatDuration(minutes) {

        if (minutes < 60) {

            return `${minutes} Minutes`;

        }

        const hours =
            Math.floor(minutes / 60);

        const remainingMinutes =
            minutes % 60;

        if (remainingMinutes === 0) {

            return `${hours} ${
                hours === 1
                    ? "Hour"
                    : "Hours"
            }`;

        }

        return `${hours}h ${remainingMinutes}m`;

    }


    /* =====================================================
       FORMAT APPOINTMENT DATE
    ===================================================== */

    function formatAppointmentDate(date) {

        if (!date) {
            return "";
        }

        const dateObject =
            new Date(`${date}T00:00:00`);

        return new Intl.DateTimeFormat(
            "en-IN",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        ).format(dateObject);

    }


    /* =====================================================
       GENERATE BOOKING ID
    ===================================================== */

    function generateBookingId() {

        const timestamp =
            Date.now()
                .toString()
                .slice(-6);

        const randomNumber =
            Math.floor(
                1000 +
                Math.random() * 9000
            );

        return (
            `TC-${timestamp}-${randomNumber}`
        );

    }


    /* =====================================================
       RENDER SERVICES
    ===================================================== */

    function renderServices(filter = "all") {

        if (!servicesGrid) {
            return;
        }

        const filteredServices =

            filter === "all"

                ? bookingServices

                : bookingServices.filter(
                    service =>
                        service.category === filter
                );


        servicesGrid.innerHTML = "";


        filteredServices.forEach(
            service => {

                const isSelected =
                    selectedServices.some(
                        item =>
                            item.id === service.id
                    );


                const serviceElement =
                    document.createElement("button");


                serviceElement.type =
                    "button";


                serviceElement.className =
                    `booking-service-option ${
                        isSelected
                            ? "selected"
                            : ""
                    }`;


                serviceElement.dataset.serviceId =
                    service.id;


                serviceElement.innerHTML = `

                    <span class="booking-service-check">

                        <i class="fa-solid fa-check"></i>

                    </span>


                    <span class="booking-service-info">

                        <strong>
                            ${service.name}
                        </strong>


                        <span class="booking-service-meta">

                            <span>
                                ${formatDuration(service.duration)}
                            </span>

                            <strong>
                                ${formatPrice(service.price)}
                            </strong>

                        </span>

                    </span>

                `;


                serviceElement.addEventListener(
                    "click",
                    () => {

                        toggleService(service.id);

                    }
                );


                servicesGrid.appendChild(
                    serviceElement
                );

            }
        );

    }


    /* =====================================================
       TOGGLE SERVICE
    ===================================================== */

    function toggleService(serviceId) {

        const service =
            bookingServices.find(
                item =>
                    item.id === serviceId
            );


        if (!service) {
            return;
        }


        const existingIndex =
            selectedServices.findIndex(
                item =>
                    item.id === serviceId
            );


        if (existingIndex >= 0) {

            selectedServices.splice(
                existingIndex,
                1
            );

        } else {

            selectedServices.push({
                ...service
            });

        }


        const activeFilter =
            document.querySelector(
                ".booking-service-filter.active"
            );


        renderServices(
            activeFilter
                ? activeFilter.dataset.bookingFilter
                : "all"
        );


        updateBookingSummary();

    }


    /* =====================================================
       SERVICE FILTERS
    ===================================================== */

    document.addEventListener(
        "click",
        event => {

            const filterButton =
                event.target.closest(
                    ".booking-service-filter"
                );


            if (!filterButton) {
                return;
            }


            document
                .querySelectorAll(
                    ".booking-service-filter"
                )
                .forEach(
                    button => {

                        button.classList.remove(
                            "active"
                        );

                    }
                );


            filterButton.classList.add(
                "active"
            );


            renderServices(
                filterButton.dataset.bookingFilter
            );

        }
    );


    /* =====================================================
       UPDATE BOOKING SUMMARY
    ===================================================== */

    function updateBookingSummary() {

        if (!summaryContainer) {
            return;
        }


        if (selectedServices.length === 0) {

            summaryContainer.innerHTML = `

                <div class="booking-empty-summary">

                    <i class="fa-solid fa-scissors"></i>

                    <p>
                        No services selected yet.
                    </p>

                </div>

            `;

        } else {

            summaryContainer.innerHTML =

                selectedServices
                    .map(
                        service => `

                            <div class="booking-summary-item">

                                <div class="booking-summary-item-info">

                                    <strong>
                                        ${service.name}
                                    </strong>

                                    <span>
                                        ${formatDuration(service.duration)}
                                    </span>

                                </div>


                                <div class="booking-summary-item-price">

                                    <strong>
                                        ${formatPrice(service.price)}
                                    </strong>


                                    <button
                                        type="button"
                                        class="booking-summary-remove"
                                        data-remove-service="${service.id}"
                                        aria-label="Remove ${service.name}"
                                    >

                                        <i class="fa-solid fa-xmark"></i>

                                    </button>

                                </div>

                            </div>

                        `
                    )
                    .join("");

        }


        const totalPrice =
            selectedServices.reduce(
                (total, service) =>
                    total + service.price,
                0
            );


        const totalDuration =
            selectedServices.reduce(
                (total, service) =>
                    total + service.duration,
                0
            );


        if (totalPriceElement) {

            totalPriceElement.textContent =
                formatPrice(totalPrice);

        }


        if (totalDurationElement) {

            totalDurationElement.textContent =
                formatDuration(totalDuration);

        }

    }


    /* =====================================================
       REMOVE SERVICE
    ===================================================== */

    document.addEventListener(
        "click",
        event => {

            const removeButton =
                event.target.closest(
                    "[data-remove-service]"
                );


            if (!removeButton) {
                return;
            }


            const serviceId =
                removeButton.dataset.removeService;


            selectedServices =
                selectedServices.filter(
                    service =>
                        service.id !== serviceId
                );


            const activeFilter =
                document.querySelector(
                    ".booking-service-filter.active"
                );


            renderServices(
                activeFilter
                    ? activeFilter.dataset.bookingFilter
                    : "all"
            );


            updateBookingSummary();

        }
    );


    /* =====================================================
       TIME SLOT SELECTION
    ===================================================== */

    document.addEventListener(
        "click",
        event => {

            const timeSlot =
                event.target.closest(
                    ".booking-time-slot"
                );


            if (!timeSlot) {
                return;
            }


            document
                .querySelectorAll(
                    ".booking-time-slot"
                )
                .forEach(
                    slot => {

                        slot.classList.remove(
                            "selected"
                        );

                    }
                );


            timeSlot.classList.add(
                "selected"
            );


            if (timeInput) {

                timeInput.value =
                    timeSlot.dataset.time;

            }

        }
    );


    /* =====================================================
       ADD SERVICE FROM SERVICE MODAL
    ===================================================== */

    window.addServiceToBooking =
        function(service) {

            if (!service) {
                return;
            }


            const normalizedService = {

                id:
                    service.id ||
                    `service-${Date.now()}`,

                name:
                    service.name ||
                    "Salon Service",

                category:
                    service.category ||
                    "other",

                duration:
                    Number(service.duration) ||
                    30,

                price:
                    Number(service.price) ||
                    0

            };


            const existingIndex =
                selectedServices.findIndex(
                    item =>
                        item.id === normalizedService.id
                );


            if (existingIndex === -1) {

                selectedServices.push(
                    normalizedService
                );

            }


            updateBookingSummary();

            openBookingModal();

        };


    /* =====================================================
       ADD COMBO FROM OFFERS
    ===================================================== */

    window.addComboToBooking =
        function(combo) {

            if (!combo) {
                return;
            }


            const normalizedCombo = {

                id:
                    combo.id ||
                    `combo-${Date.now()}`,

                name:
                    combo.name ||
                    "Salon Combo",

                category:
                    "combo",

                duration:
                    Number(combo.duration) ||
                    90,

                price:
                    Number(combo.price) ||
                    0

            };


            const existingIndex =
                selectedServices.findIndex(
                    item =>
                        item.id === normalizedCombo.id
                );


            if (existingIndex === -1) {

                selectedServices.push(
                    normalizedCombo
                );

            }


            updateBookingSummary();

            openBookingModal();

        };


    /* =====================================================
       RESET BOOKING FORM
    ===================================================== */

    function resetBookingForm() {

        form.reset();


        selectedServices = [];


        document
            .querySelectorAll(
                ".booking-time-slot"
            )
            .forEach(
                slot => {

                    slot.classList.remove(
                        "selected"
                    );

                }
            );


        if (timeInput) {

            timeInput.value = "";

        }


        renderServices();

        updateBookingSummary();

        setMinimumDate();

    }


    /* =====================================================
       SUBMIT BUTTON STATE
    ===================================================== */

    function setSubmittingState(submitting) {

        isSubmitting =
            submitting;


        if (!submitButton) {
            return;
        }


        submitButton.disabled =
            submitting;


        if (submitting) {

            if (
                !submitButton.dataset.originalHtml
            ) {

                submitButton.dataset.originalHtml =
                    submitButton.innerHTML;

            }


            submitButton.innerHTML = `

                <span>
                    Submitting Appointment...
                </span>

                <i class="fa-solid fa-spinner fa-spin"></i>

            `;

        } else {

            if (
                submitButton.dataset.originalHtml
            ) {

                submitButton.innerHTML =
                    submitButton.dataset.originalHtml;

            }

        }

    }


    /* =====================================================
       CLOSE SUCCESS POPUP
    ===================================================== */

    function closeBookingSuccessPopup() {

        const successPopup =
            document.getElementById(
                "bookingSuccessPopup"
            );


        if (!successPopup) {
            return;
        }


        successPopup.classList.remove(
            "active"
        );


        successPopup.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "booking-success-open"
        );

    }


    /* =====================================================
       SHOW SUCCESS POPUP
    ===================================================== */

    function showBookingSuccessPopup(
        bookingId,
        name,
        date,
        time,
        totalPrice
    ) {

        const successPopup =
            document.getElementById(
                "bookingSuccessPopup"
            );


        if (!successPopup) {

            console.error(
                "Booking success popup not found."
            );

            return;

        }


        const bookingIdElement =
            document.getElementById(
                "successBookingId"
            );


        const customerNameElement =
            document.getElementById(
                "successCustomerName"
            );


        const appointmentDateElement =
            document.getElementById(
                "successAppointmentDate"
            );


        const appointmentTimeElement =
            document.getElementById(
                "successAppointmentTime"
            );


        const appointmentAmountElement =
            document.getElementById(
                "successAppointmentAmount"
            );


        if (bookingIdElement) {

            bookingIdElement.textContent =
                bookingId;

        }


        if (customerNameElement) {

            customerNameElement.textContent =
                name;

        }


        if (appointmentDateElement) {

            appointmentDateElement.textContent =
                formatAppointmentDate(date);

        }


        if (appointmentTimeElement) {

            appointmentTimeElement.textContent =
                time;

        }


        if (appointmentAmountElement) {

            appointmentAmountElement.textContent =
                formatPrice(totalPrice);

        }


        successPopup.classList.add(
            "active"
        );


        successPopup.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "booking-success-open"
        );

    }


    /* =====================================================
       SUCCESS POPUP EVENTS
    ===================================================== */

    document.addEventListener(
        "click",
        event => {

            const successClose =
                event.target.closest(
                    "#bookingSuccessClose"
                );


            const successDone =
                event.target.closest(
                    "#bookingSuccessDone"
                );


            const successBackdrop =
                event.target.matches(
                    "[data-close-success-popup]"
                );


            if (
                successClose ||
                successDone ||
                successBackdrop
            ) {

                closeBookingSuccessPopup();

            }

        }
    );


    /* =====================================================
       FORM SUBMISSION
    ===================================================== */

    form.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            if (isSubmitting) {
                return;
            }


            /* =================================================
               GET VALUES
            ================================================= */

            const name =
                nameInput?.value.trim() || "";


            const phone =
                phoneInput?.value.trim() || "";


            const email =
                emailInput?.value.trim() || "";


            const date =
                dateInput?.value || "";


            const time =
                timeInput?.value || "";


            /* =================================================
               NAME VALIDATION
            ================================================= */

            const validNamePattern =
                /^[A-Za-z][A-Za-z\s.'-]{1,49}$/;


            if (!name) {

                alert(
                    "Please enter your full name."
                );

                nameInput?.focus();

                return;

            }


            if (
                !validNamePattern.test(name)
            ) {

                alert(
                    "Please enter a valid full name."
                );

                nameInput?.focus();

                return;

            }


            /* =================================================
               PHONE VALIDATION
            ================================================= */

            const cleanPhone =
                phone.replace(/\D/g, "");


            const indianMobilePattern =
                /^[6-9]\d{9}$/;


            if (
                !indianMobilePattern.test(
                    cleanPhone
                )
            ) {

                alert(
                    "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
                );

                phoneInput?.focus();

                return;

            }


            /* =================================================
               EMAIL VALIDATION
            ================================================= */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


            if (
                email &&
                !emailPattern.test(email)
            ) {

                alert(
                    "Please enter a valid email address."
                );

                emailInput?.focus();

                return;

            }


            /* =================================================
               SERVICES VALIDATION
            ================================================= */

            if (
                selectedServices.length === 0
            ) {

                alert(
                    "Please select at least one service."
                );

                return;

            }


            /* =================================================
               DATE VALIDATION
            ================================================= */

            if (!date) {

                alert(
                    "Please select an appointment date."
                );

                dateInput?.focus();

                return;

            }


            const selectedDate =
                new Date(
                    `${date}T00:00:00`
                );


            const today =
                new Date();


            today.setHours(
                0,
                0,
                0,
                0
            );


            if (
                selectedDate < today
            ) {

                alert(
                    "Please select today or a future appointment date."
                );

                dateInput?.focus();

                return;

            }


            /* =================================================
               TIME VALIDATION
            ================================================= */

            if (!time) {

                alert(
                    "Please select your preferred appointment time."
                );

                return;

            }


            /* =================================================
               TOTAL PRICE
            ================================================= */

            const totalPrice =
                selectedServices.reduce(
                    (total, service) =>
                        total + service.price,
                    0
                );


            /* =================================================
               GENERATE BOOKING ID
            ================================================= */

            const bookingId =
                generateBookingId();


            /* =================================================
               CREATE BOOKING DATA
            ================================================= */

            const bookingData = {

                bookingId:
                    bookingId,

                name:
                    name,

                phone:
                    `+91 ${cleanPhone}`,

                email:
                    email,

                services:
                    selectedServices
                        .map(
                            service =>
                                service.name
                        )
                        .join(", "),

                date:
                    date,

                time:
                    time,

                amount:
                    `₹${totalPrice}`

            };


            /* =================================================
               CREATE URL SEARCH PARAMETERS

               MATCHES Code.gs e.parameter
            ================================================= */

            const requestData =
                new URLSearchParams();


            requestData.append(
                "bookingId",
                bookingData.bookingId
            );


            requestData.append(
                "name",
                bookingData.name
            );


            requestData.append(
                "phone",
                bookingData.phone
            );


            requestData.append(
                "email",
                bookingData.email || ""
            );


            requestData.append(
                "services",
                bookingData.services
            );


            requestData.append(
                "date",
                bookingData.date
            );


            requestData.append(
                "time",
                bookingData.time
            );


            requestData.append(
                "amount",
                bookingData.amount
            );


            /* =================================================
               DEBUG LOGS
            ================================================= */

            console.log(
                "================================"
            );


            console.log(
                "TRENDY CUTZ APPOINTMENT SUBMISSION"
            );


            console.log(
                "URL:",
                GOOGLE_SCRIPT_URL
            );


            console.log(
                "Booking Data:",
                Object.fromEntries(
                    requestData.entries()
                )
            );


            console.log(
                "================================"
            );


            /* =================================================
               SUBMIT TO GOOGLE SHEETS
            ================================================= */

            try {

                setSubmittingState(true);


                /*
                   IMPORTANT:

                   Code.gs reads e.parameter.

                   URLSearchParams is sent as:
                   application/x-www-form-urlencoded.

                   no-cors is required for this
                   static website -> Apps Script setup.
                */

                await fetch(
                    GOOGLE_SCRIPT_URL,
                    {
                        method: "POST",

                        mode: "no-cors",

                        body: requestData
                    }
                );


                console.log(
                    "Appointment POST request sent."
                );


                /*
                   IMPORTANT:

                   In no-cors mode the browser cannot
                   inspect the Apps Script response.

                   A completed fetch means the request
                   was sent, but cannot guarantee that
                   Apps Script successfully saved it.
                */


                setSubmittingState(false);


                closeBookingModal(true);


                resetBookingForm();


                setTimeout(
                    () => {

                        showBookingSuccessPopup(
                            bookingId,
                            name,
                            date,
                            time,
                            totalPrice
                        );

                    },
                    150
                );


            } catch (error) {


                console.error(
                    "Appointment Submission Error:",
                    error
                );


                setSubmittingState(false);


                alert(
                    "Unable to submit your appointment. Please check your internet connection and try again."
                );

            }

        }
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    setMinimumDate();

    renderServices();

    updateBookingSummary();

}