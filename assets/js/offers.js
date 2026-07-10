document.addEventListener("DOMContentLoaded", () => {


/* =====================================================
   COMBO DATA
===================================================== */

const combos = [


    /* =================================================
       MEN
    ================================================== */

    {
        id: "gentlemans-essential",

        title: "Gentleman's Essential",

        category: "men",

        categoryLabel: "Men • Grooming",

        icon: "fa-user-tie",

        description:
            "The essential grooming package for a clean and confident everyday appearance.",

        services: [

            {
                name: "Style Haircut",
                description: "Professional precision haircut"
            },

            {
                name: "Beard Styling",
                description: "Professional beard shaping"
            },

            {
                name: "Classic Hair Wash",
                description: "Refreshing hair cleansing"
            }

        ],

        originalPrice: 580,

        offerPrice: 499,

        duration: "75 Minutes"

    },



    {
        id: "signature-grooming",

        title: "Signature Grooming",

        category: "men",

        categoryLabel: "Men • Premium Grooming",

        icon: "fa-crown",

        description:
            "A complete premium grooming experience for the modern gentleman.",

        services: [

            {
                name: "Top Stylist Haircut",
                description: "Haircut by experienced stylist"
            },

            {
                name: "Signature Beard",
                description: "Premium beard grooming"
            },

            {
                name: "Signature Hair Wash",
                description: "Professional L'Oréal cleansing"
            },

            {
                name: "Head Massage",
                description: "Relaxing scalp massage"
            }

        ],

        originalPrice: 1180,

        offerPrice: 899,

        duration: "120 Minutes"

    },



    /* =================================================
       WOMEN
    ================================================== */

    {
        id: "style-refresh",

        title: "Style Refresh",

        category: "women",

        categoryLabel: "Women • Hair",

        icon: "fa-wand-magic-sparkles",

        description:
            "Refresh your complete look with professional haircut, care and styling.",

        services: [

            {
                name: "Straight / U Cut",
                description: "Professional haircut"
            },

            {
                name: "Signature Hair Wash",
                description: "Premium hair cleansing"
            },

            {
                name: "Straight Blow Dry",
                description: "Professional finishing"
            }

        ],

        originalPrice: 1250,

        offerPrice: 999,

        duration: "100 Minutes"

    },



    {
        id: "glow-package",

        title: "The Glow Package",

        category: "women",

        categoryLabel: "Women • Beauty",

        icon: "fa-spa",

        description:
            "A complete beauty package created to refresh and brighten your appearance.",

        services: [

            {
                name: "Fruit Facial",
                description: "Refreshing skin facial"
            },

            {
                name: "D-Tan Face",
                description: "Professional de-tan treatment"
            },

            {
                name: "Eyebrow Threading",
                description: "Professional eyebrow shaping"
            }

        ],

        originalPrice: 1450,

        offerPrice: 1099,

        duration: "120 Minutes"

    },



    /* =================================================
       HAIR CARE
    ================================================== */

    {
        id: "hair-rescue",

        title: "Hair Rescue",

        category: "hair",

        categoryLabel: "Unisex • Hair Care",

        icon: "fa-droplet",

        description:
            "A professional hair care package for nourishment, relaxation and healthier looking hair.",

        services: [

            {
                name: "Classic Hair Spa",
                description: "Deep nourishment treatment"
            },

            {
                name: "Signature Hair Wash",
                description: "Premium cleansing treatment"
            },

            {
                name: "Head Massage",
                description: "Relaxing scalp treatment"
            }

        ],

        originalPrice: 1880,

        offerPrice: 1499,

        duration: "120 Minutes"

    },



    {
        id: "premium-hair-care",

        title: "Premium Hair Care",

        category: "hair",

        categoryLabel: "Unisex • Premium Care",

        icon: "fa-star",

        description:
            "A complete premium hair treatment and styling package.",

        services: [

            {
                name: "Signature Hair Spa",
                description: "Premium professional hair spa"
            },

            {
                name: "Signature Hair Wash",
                description: "Professional L'Oréal cleansing"
            },

            {
                name: "Professional Styling",
                description: "Complete hair finishing"
            }

        ],

        originalPrice: 2580,

        offerPrice: 1999,

        duration: "150 Minutes"

    },



    /* =================================================
       BEAUTY
    ================================================== */

    {
        id: "classic-beauty",

        title: "Classic Beauty",

        category: "beauty",

        categoryLabel: "Beauty • Skin",

        icon: "fa-gem",

        description:
            "Professional skin and beauty services combined into one complete package.",

        services: [

            {
                name: "Classic Gold Facial",
                description: "Professional skin treatment"
            },

            {
                name: "D-Tan Face",
                description: "De-tanning treatment"
            },

            {
                name: "Eyebrow Threading",
                description: "Professional eyebrow shaping"
            }

        ],

        originalPrice: 2450,

        offerPrice: 1899,

        duration: "150 Minutes"

    },



    {
        id: "premium-glow",

        title: "Premium Glow",

        category: "beauty",

        categoryLabel: "Beauty • Premium",

        icon: "fa-sparkles",

        description:
            "A premium skin transformation package designed for a radiant and refreshed appearance.",

        services: [

            {
                name: "Shine & Glow Facial",
                description: "Premium facial treatment"
            },

            {
                name: "Premium D-Tan Face",
                description: "Advanced de-tan treatment"
            },

            {
                name: "Classic Manicure",
                description: "Professional hand care"
            }

        ],

        originalPrice: 4600,

        offerPrice: 3499,

        duration: "180 Minutes"

    }

];



/* =====================================================
   FEATURED COMBO
===================================================== */

const featuredCombo = {

    id: "complete-transformation",

    title: "The Complete Transformation",

    category: "men",

    categoryLabel: "Featured • Grooming",

    icon: "fa-scissors",

    description:
        "A complete premium grooming experience designed to refresh your entire style.",

    services: [

        {
            name: "Signature Haircut",
            description: "Professional precision haircut"
        },

        {
            name: "Hair Wash",
            description: "Refreshing professional cleansing"
        },

        {
            name: "Head Massage",
            description: "Relaxing scalp massage"
        },

        {
            name: "Professional Styling",
            description: "Complete finishing and styling"
        }

    ],

    originalPrice: 1200,

    offerPrice: 899,

    duration: "120 Minutes"

};



/* =====================================================
   ELEMENTS
===================================================== */

const offersGrid =
    document.getElementById("offersGrid");


const modal =
    document.getElementById("comboModal");


const modalClose =
    document.getElementById("comboModalClose");


const modalOverlay =
    document.querySelector(".combo-modal-overlay");


const comboBookButton =
    document.getElementById("comboBookButton");


let selectedCombo = null;



/* =====================================================
   FORMAT PRICE
===================================================== */

function formatPrice(price) {

    return `₹${price.toLocaleString("en-IN")}`;

}



/* =====================================================
   CALCULATE DISCOUNT
===================================================== */

function calculateDiscount(original, offer) {

    return Math.round(

        ((original - offer) / original) * 100

    );

}



/* =====================================================
   RENDER COMBOS
===================================================== */

function renderCombos(filter = "all") {


    offersGrid.innerHTML = "";


    const filteredCombos = combos.filter(combo => {

        return (

            filter === "all" ||

            combo.category === filter

        );

    });



    filteredCombos.forEach(combo => {


        const discount =
            calculateDiscount(
                combo.originalPrice,
                combo.offerPrice
            );


        const card =
            document.createElement("article");


        card.className =
            "offer-card";


        card.innerHTML = `


            <div class="offer-card-top">


                <div class="offer-icon">

                    <i class="fa-solid ${combo.icon}"></i>

                </div>


                <span class="offer-discount">

                    SAVE ${discount}%

                </span>


            </div>



            <span class="offer-category">

                ${combo.categoryLabel}

            </span>



            <h3>

                ${combo.title}

            </h3>



            <p class="offer-card-description">

                ${combo.description}

            </p>



            <div class="offer-card-services">


                ${combo.services
                    .slice(0, 3)
                    .map(service => `

                        <span>

                            <i class="fa-solid fa-check"></i>

                            ${service.name}

                        </span>

                    `)
                    .join("")}


            </div>



            <div class="offer-card-footer">


                <div>


                    <span class="offer-price-old">

                        ${formatPrice(combo.originalPrice)}

                    </span>


                    <strong class="offer-price-new">

                        ${formatPrice(combo.offerPrice)}

                    </strong>


                </div>



                <button
                    class="offer-card-button"
                    aria-label="View ${combo.title}"
                >

                    <i class="fa-solid fa-arrow-right"></i>

                </button>


            </div>

        `;



        card.addEventListener("click", () => {

            openComboModal(combo);

        });


        offersGrid.appendChild(card);

    });

}



/* =====================================================
   OPEN COMBO MODAL
===================================================== */

function openComboModal(combo) {


    selectedCombo = combo;


    document
        .getElementById("comboModalTitle")
        .textContent =
        combo.title;


    document
        .getElementById("comboModalCategory")
        .textContent =
        combo.categoryLabel;


    document
        .getElementById("comboModalDescription")
        .textContent =
        combo.description;


    document
        .getElementById("comboModalIcon")
        .className =
        `fa-solid ${combo.icon}`;


    document
        .getElementById("comboOriginalPrice")
        .textContent =
        formatPrice(combo.originalPrice);


    document
        .getElementById("comboOfferPrice")
        .textContent =
        formatPrice(combo.offerPrice);


    document
        .getElementById("comboSavings")
        .textContent =
        formatPrice(
            combo.originalPrice -
            combo.offerPrice
        );


    document
        .getElementById("comboDuration")
        .textContent =
        combo.duration;



    renderComboServices(combo);


    modal.classList.add("active");


    document.body.style.overflow =
        "hidden";

}



/* =====================================================
   RENDER COMBO SERVICES
===================================================== */

function renderComboServices(combo) {


    const servicesList =
        document.getElementById(
            "comboServicesList"
        );


    servicesList.innerHTML = "";


    combo.services.forEach(

        (service, index) => {


            const item =
                document.createElement("div");


            item.className =
                "combo-service-item";


            item.innerHTML = `


                <span class="combo-service-number">

                    ${String(index + 1)
                        .padStart(2, "0")}

                </span>



                <div>


                    <h4>

                        ${service.name}

                    </h4>


                    <p>

                        ${service.description}

                    </p>


                </div>



                <i class="fa-solid fa-check"></i>


            `;


            servicesList.appendChild(item);

        }

    );

}



/* =====================================================
   FILTER COMBOS
===================================================== */

document
    .querySelectorAll(".offer-filter")
    .forEach(button => {


        button.addEventListener("click", () => {


            document
                .querySelectorAll(".offer-filter")
                .forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });


            button.classList.add("active");


            renderCombos(

                button.dataset.filter

            );


        });

    });



/* =====================================================
   FEATURED BUTTON
===================================================== */

document
    .querySelector(
        ".featured-offer-button"
    )
    .addEventListener("click", () => {

        openComboModal(featuredCombo);

    });



/* =====================================================
   ADD COMBO TO APPOINTMENT
===================================================== */

comboBookButton.addEventListener(
    "click",
    () => {


        if (!selectedCombo) return;


        console.log(

            "Selected Combo:",

            selectedCombo

        );


        /*
            NEXT STEP:

            We will connect this combo
            to the appointment form.

            The appointment form will support:

            - Multiple individual services
            - Multiple combos
            - Selected variants
            - Date
            - Available time slots
            - Customer information
            - Automatic total calculation
        */


        closeComboModal();


        const appointmentSection =
            document.getElementById(
                "appointment"
            );


        if (appointmentSection) {

            appointmentSection.scrollIntoView({

                behavior: "smooth"

            });

        }


    }
);



/* =====================================================
   CLOSE MODAL
===================================================== */

function closeComboModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


modalClose.addEventListener(

    "click",

    closeComboModal

);


modalOverlay.addEventListener(

    "click",

    closeComboModal

);


document.addEventListener(

    "keydown",

    event => {


        if (event.key === "Escape") {

            closeComboModal();

        }


    }
);



/* =====================================================
   INITIAL RENDER
===================================================== */

renderCombos();


});