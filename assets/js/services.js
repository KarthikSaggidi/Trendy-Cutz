document.addEventListener("DOMContentLoaded", () => {


/* =====================================================
   COMPLETE TRENDY CUTZ SERVICE DATA
===================================================== */

const services = [


/* =====================================================
   HAIRCUT
===================================================== */

{
    id: "mens-haircut",

    title: "Men's Haircut",

    category: "hair",

    categoryLabel: "Men • Hair",

    icon: "fa-scissors",

    description:
        "Professional haircuts ranging from classic grooming to creative styling.",

    groups: [

        {
            name: "Choose Haircut",

            options: [

                {
                    name: "Hair Cut",
                    price: 200,
                    duration: "30 Minutes"
                },

                {
                    name: "Style Hair Cut",
                    price: 250,
                    duration: "40 Minutes"
                },

                {
                    name: "Hair Cut — Top Stylist",
                    price: 300,
                    duration: "45 Minutes"
                },

                {
                    name: "Creative Hair Cut — Top Stylist",
                    price: 400,
                    duration: "60 Minutes"
                },

                {
                    name: "Finishing Line",
                    price: 150,
                    duration: "20 Minutes"
                }

            ]
        }

    ]

},



/* =====================================================
   WOMEN HAIRCUT
===================================================== */

{
    id: "women-haircut",

    title: "Women's Haircut",

    category: "hair",

    categoryLabel: "Women • Hair",

    icon: "fa-wand-magic-sparkles",

    description:
        "Professional haircut services designed according to your preferred style.",

    groups: [

        {
            name: "Choose Haircut",

            options: [

                {
                    name: "Straight / U Cut",
                    price: 500,
                    duration: "45 Minutes"
                },

                {
                    name: "Layer's Cut",
                    price: 800,
                    duration: "60 Minutes"
                },

                {
                    name: "Advanced Cut",
                    price: 1100,
                    suffix: "+",
                    duration: "75 Minutes"
                },

                {
                    name: "Fringe / Bangs",
                    price: 300,
                    duration: "30 Minutes"
                }

            ]
        }

    ]

},



/* =====================================================
   BEARD
===================================================== */

{
    id: "beard",

    title: "Beard Grooming",

    category: "grooming",

    categoryLabel: "Men • Grooming",

    icon: "fa-user",

    description:
        "Professional beard trimming, shaping and signature grooming.",

    groups: [

        {
            name: "Choose Service",

            options: [

                {
                    name: "Shave / Trim",
                    price: 120,
                    duration: "20 Minutes"
                },

                {
                    name: "Beard Styling",
                    price: 150,
                    duration: "30 Minutes"
                },

                {
                    name: "Signature Beard",
                    price: 300,
                    duration: "45 Minutes"
                }

            ]
        }

    ]

},



/* =====================================================
   HAIR WASH
===================================================== */

{
    id: "hair-wash",

    title: "Hair Wash",

    category: "hair",

    categoryLabel: "Unisex • Hair Care",

    icon: "fa-shower",

    description:
        "Professional cleansing treatments for refreshed and healthy hair.",

    groups: [

        {
            name: "Men",

            options: [

                {
                    name: "Classic Wash",
                    price: 180,
                    duration: "20 Minutes"
                },

                {
                    name: "Signature Wash — L'Oréal",
                    price: 280,
                    duration: "30 Minutes"
                }

            ]
        },


        {
            name: "Women",

            options: [

                {
                    name: "Classic Wash",
                    price: 350,
                    duration: "30 Minutes"
                },

                {
                    name: "Signature Wash — L'Oréal",
                    price: 450,
                    duration: "40 Minutes"
                }

            ]
        }

    ]

},



/* =====================================================
   HEAD MASSAGE
===================================================== */

{
    id: "head-massage",

    title: "Head Massage",

    category: "treatment",

    categoryLabel: "Unisex • Relaxation",

    icon: "fa-hands",

    description:
        "Relaxing scalp massage services designed to relieve stress and refresh the scalp.",

    groups: [

        {
            name: "Men",

            options: [

                {
                    name: "Classic Massage",
                    price: 180,
                    duration: "10 Minutes"
                },

                {
                    name: "Signature Massage",
                    price: 300,
                    duration: "20 Minutes"
                }

            ]
        },


        {
            name: "Women",

            options: [

                {
                    name: "Classic Massage",
                    price: 300,
                    duration: "20 Minutes"
                },

                {
                    name: "Signature Massage",
                    price: 480,
                    duration: "30 Minutes"
                }

            ]
        }

    ]

},



/* =====================================================
   D-TAN
===================================================== */

{
    id: "dtan",

    title: "D-Tan Treatment",

    category: "beauty",

    categoryLabel: "Beauty • Skin",

    icon: "fa-sun",

    description:
        "Professional de-tanning treatments available in regular and premium options.",

    groups: [

        {
            name: "Regular",

            options: [

                { name: "Face", price: 600 },
                { name: "Neck", price: 350 },
                { name: "Hands", price: 600 },
                { name: "Body", price: 2400 },
                { name: "Cleanup", price: 600 },
                { name: "Massage", price: 600 }

            ]
        },


        {
            name: "Premium",

            options: [

                { name: "Face", price: 950 },
                { name: "Neck", price: 500 },
                { name: "Hands", price: 950 },
                { name: "Body", price: 4000 }

            ]
        }

    ]

},



/* =====================================================
   FACIALS
===================================================== */

{
    id: "facials",

    title: "Facials",

    category: "beauty",

    categoryLabel: "Unisex • Beauty & Skin",

    icon: "fa-spa",

    description:
        "Explore regular, classic and premium facial treatments for different skin requirements.",

    groups: [

        {
            name: "Regular Facials",

            options: [

                { name: "Fruit", price: 800 },
                { name: "Pearl", price: 1100 },
                { name: "Papaya", price: 1300 },
                { name: "Banana", price: 1300 },
                { name: "Gold", price: 1400 },
                { name: "Diamond", price: 1500 }

            ]

        },


        {
            name: "Classic Facials",

            options: [

                { name: "Gold", price: 1800 },
                { name: "Diamond", price: 2000 },
                { name: "Whitening", price: 2000 },
                { name: "Wine", price: 1800 },
                { name: "Acne", price: 2100 },
                { name: "Pigmentation", price: 2500 },
                { name: "Bridal", price: 3000 }

            ]

        },


        {
            name: "Premium Facials",

            options: [

                { name: "D-Tan Facial", price: 2500 },
                { name: "Shine & Glow", price: 2900 },
                { name: "Anti Aging", price: 3200 },
                { name: "Bridal", price: 4200 },
                { name: "Power Brightening", price: 4600 },
                { name: "Diamond", price: 4600 }

            ]

        }

    ]

},



/* =====================================================
   THREADING
===================================================== */

{
    id: "threading",

    title: "Threading",

    category: "beauty",

    categoryLabel: "Women • Beauty",

    icon: "fa-feather",

    description:
        "Professional threading services for precise facial grooming.",

    groups: [

        {
            name: "Choose Area",

            options: [

                { name: "Eyebrows", price: 50 },
                { name: "Face", price: 150 },
                { name: "Upper Lips", price: 50 },
                { name: "Jawline", price: 50 }

            ]
        }

    ]

},



/* =====================================================
   MANICURE
===================================================== */

{
    id: "manicure",

    title: "Manicure",

    category: "nails",

    categoryLabel: "Nail Care",

    icon: "fa-hand-sparkles",

    description:
        "Professional manicure services for clean, healthy and beautiful hands.",

    groups: [

        {
            name: "Choose Manicure",

            options: [

                { name: "Regular", price: 400 },
                { name: "Classic", price: 750 },
                { name: "Premium", price: 1200 },
                { name: "Nail Cut & Filing", price: 100 }

            ]
        }

    ]

},



/* =====================================================
   PEDICURE
===================================================== */

{
    id: "pedicure",

    title: "Pedicure",

    category: "nails",

    categoryLabel: "Nail Care",

    icon: "fa-shoe-prints",

    description:
        "Relaxing and professional foot care treatments.",

    groups: [

        {
            name: "Choose Pedicure",

            options: [

                { name: "Regular", price: 500 },
                { name: "Classic", price: 800 },
                { name: "Premium", price: 1300 },
                { name: "Nail Cut & Filing", price: 180 }

            ]
        }

    ]

},



/* =====================================================
   WAXING
===================================================== */

{
    id: "waxing",

    title: "Waxing",

    category: "waxing",

    categoryLabel: "Women • Grooming",

    icon: "fa-leaf",

    description:
        "Choose regular, classic or premium waxing according to your preferred treatment.",

    groups: [

        {
            name: "Regular Waxing",

            options: [

                { name: "Full Hands", price: 550 },
                { name: "Half Hands", price: 350 },
                { name: "Full Legs", price: 700 },
                { name: "Half Legs", price: 550 },
                { name: "Face Wax", price: 250 },
                { name: "Under Arms", price: 280 }

            ]
        },


        {
            name: "Classic Waxing",

            options: [

                { name: "Full Hands", price: 800 },
                { name: "Half Hands", price: 500 },
                { name: "Full Legs", price: 1200 },
                { name: "Half Legs", price: 700 },
                { name: "Under Arms", price: 350 }

            ]
        },


        {
            name: "Premium Waxing",

            options: [

                { name: "Full Hands", price: 1000 },
                { name: "Half Hands", price: 800 },
                { name: "Full Legs", price: 1500 },
                { name: "Half Legs", price: 1000 },
                { name: "Face Wax", price: 600 },
                { name: "Under Arms", price: 500 },
                { name: "Jawline", price: 120 },
                { name: "Upper Lips", price: 80 },
                { name: "Lower Lips", price: 80 }

            ]
        }

    ]

},



/* =====================================================
   HAIR SPA
===================================================== */

{
    id: "hair-spa",

    title: "Hair Spa",

    category: "treatment",

    categoryLabel: "Unisex • Hair Treatment",

    icon: "fa-droplet",

    description:
        "Professional hair and scalp spa treatments for nourishment and relaxation.",

    groups: [

        {
            name: "Classic Spa — 40 Minutes",

            options: [

                { name: "Short Length", price: 1100 },
                { name: "Medium Length", price: 1400 },
                { name: "Long Length", price: 1700, suffix: "+" }

            ]
        },


        {
            name: "Signature Spa — 60 Minutes",

            options: [

                { name: "Short Length", price: 1550 },
                { name: "Medium Length", price: 1850 },
                { name: "Long Length", price: 2150, suffix: "+" }

            ]
        }

    ]

},



/* =====================================================
   HAIR COLOUR
===================================================== */

{
    id: "hair-colour",

    title: "Hair Colour",

    category: "colour",

    categoryLabel: "Unisex • Hair Colour",

    icon: "fa-palette",

    description:
        "Professional hair colouring using premium salon brands and customized options.",

    groups: [

        {
            name: "Short Length",

            options: [

                { name: "L'Oréal Majirel", price: 2500 },
                { name: "L'Oréal Inoa", price: 3200 },
                { name: "Matrix", price: 2000 }

            ]
        },


        {
            name: "Medium Length",

            options: [

                { name: "L'Oréal Majirel", price: 2800 },
                { name: "L'Oréal Inoa", price: 3700 },
                { name: "Matrix", price: 2300 }

            ]
        },


        {
            name: "Long Length",

            options: [

                { name: "L'Oréal Majirel", price: 3100 },
                { name: "L'Oréal Inoa", price: 4200 },
                { name: "Matrix", price: 2600 }

            ]
        },


        {
            name: "Root Touch Up",

            options: [

                { name: "L'Oréal Majirel", price: 800, suffix: "+" },
                { name: "L'Oréal Inoa", price: 1200, suffix: "+" },
                { name: "Matrix", price: 600, suffix: "+" }

            ]
        },


        {
            name: "Highlights",

            options: [

                { name: "Per Streak", price: 400, suffix: "+" },
                { name: "Global", price: 4200, suffix: "+" },
                { name: "Highlights With Global", price: 4800, suffix: "+" }

            ]
        }

    ]

},



/* =====================================================
   HAIR STYLING
===================================================== */

{
    id: "hair-styling",

    title: "Hair Styling",

    category: "hair",

    categoryLabel: "Unisex • Styling",

    icon: "fa-wind",

    description:
        "Professional styling and finishing services for different hair lengths and looks.",

    groups: [

        {
            name: "Styling",

            options: [

                { name: "Straight Blow Dry", price: 300 },
                { name: "Ironing — Short Length", price: 650 },
                { name: "Ironing — Medium Length", price: 800 },
                { name: "Ironing — Long Length", price: 950, suffix: "+" },
                { name: "Out / In Blow Dry", price: 450 },
                { name: "Curly Hair Styling", price: 450 },
                { name: "Tongs — Medium Length", price: 800 },
                { name: "Tongs — Long Length", price: 950, suffix: "+" }

            ]
        }

    ]

},



/* =====================================================
   STRAIGHTENING
===================================================== */

{
    id: "straightening",

    title: "Straightening",

    category: "treatment",

    categoryLabel: "Hair Treatment",

    icon: "fa-grip-lines",

    description:
        "Professional permanent hair straightening services according to hair length.",

    groups: [

        {
            name: "Choose Hair Length",

            options: [

                { name: "Short Length", price: 6000 },
                { name: "Medium Length", price: 7500 },
                { name: "Long Length", price: 9000, suffix: "+" }

            ]
        }

    ]

},



/* =====================================================
   REBONDING
===================================================== */

{
    id: "rebonding",

    title: "Rebonding",

    category: "treatment",

    categoryLabel: "Hair Treatment",

    icon: "fa-wand-magic",

    description:
        "Professional hair rebonding treatment for smooth and straight results.",

    groups: [

        {
            name: "Choose Hair Length",

            options: [

                { name: "Short Length", price: 6200 },
                { name: "Medium Length", price: 7800 },
                { name: "Long Length", price: 9500, suffix: "+" }

            ]
        }

    ]

},



/* =====================================================
   PERMING
===================================================== */

{
    id: "perming",

    title: "Perming",

    category: "treatment",

    categoryLabel: "Hair Treatment",

    icon: "fa-arrows-spin",

    description:
        "Professional perming treatments for long-lasting curls and texture.",

    groups: [

        {
            name: "Choose Hair Length",

            options: [

                { name: "Short Length", price: 4000 },
                { name: "Medium Length", price: 6000 },
                { name: "Long Length", price: 8000, suffix: "+" }

            ]
        }

    ]

}

];



/* =====================================================
   ELEMENTS
===================================================== */

const servicesGrid =
    document.getElementById("servicesGrid");

const modal =
    document.getElementById("serviceModal");

const modalClose =
    document.getElementById("serviceModalClose");

const modalOverlay =
    document.querySelector(".service-modal-overlay");

const optionGroups =
    document.getElementById("serviceOptionGroups");

const modalBookButton =
    document.getElementById("modalBookButton");


let selectedService = null;

let selectedOption = null;



/* =====================================================
   FORMAT PRICE
===================================================== */

function formatPrice(option) {

    return `₹${option.price.toLocaleString("en-IN")}${option.suffix || ""}`;

}



/* =====================================================
   GENERATE SERVICE CARDS
===================================================== */

function renderServices(filter = "all") {

    servicesGrid.innerHTML = "";


    const filteredServices = services.filter(service => {

        return (
            filter === "all" ||
            service.category === filter
        );

    });


    filteredServices.forEach((service, index) => {


        const allOptions =
            service.groups.flatMap(group => group.options);


        const lowestPrice =
            Math.min(...allOptions.map(option => option.price));


        const card =
            document.createElement("article");


        card.className = "service-card";


        card.innerHTML = `

            <span class="service-number">

                ${String(index + 1).padStart(2, "0")}

            </span>


            <div class="service-icon">

                <i class="fa-solid ${service.icon}"></i>

            </div>


            <span class="service-category">

                ${service.categoryLabel}

            </span>


            <h3>

                ${service.title}

            </h3>


            <p>

                ${service.description}

            </p>


            <div class="service-card-footer">


                <div class="service-price">

                    <span>Starting From</span>

                    <strong>

                        ₹${lowestPrice.toLocaleString("en-IN")}

                    </strong>

                </div>


                <button
                    class="service-details-button"
                    aria-label="View ${service.title}"
                >

                    <i class="fa-solid fa-arrow-right"></i>

                </button>


            </div>

        `;


        card.addEventListener("click", () => {

            openServiceModal(service);

        });


        servicesGrid.appendChild(card);

    });

}



/* =====================================================
   OPEN MODAL
===================================================== */

function openServiceModal(service) {

    selectedService = service;

    selectedOption = null;


    document.getElementById("modalTitle")
        .textContent = service.title;


    document.getElementById("modalCategory")
        .textContent = service.categoryLabel;


    document.getElementById("modalDescription")
        .textContent = service.description;


    document.getElementById("modalIcon")
        .className =
        `fa-solid ${service.icon}`;


    document.getElementById("selectedVariantName")
        .textContent =
        "Select an option";


    document.getElementById("selectedPrice")
        .textContent = "—";


    document.getElementById("selectedDuration")
        .textContent =
        "Duration varies";


    modalBookButton.disabled = true;


    renderOptionGroups(service);


    modal.classList.add("active");


    document.body.style.overflow = "hidden";

}



/* =====================================================
   RENDER OPTION GROUPS
===================================================== */

function renderOptionGroups(service) {

    optionGroups.innerHTML = "";


    service.groups.forEach((group, groupIndex) => {


        const groupElement =
            document.createElement("div");


        groupElement.className =
            "service-option-group";


        groupElement.innerHTML = `

            <button
                class="option-group-header
                ${groupIndex === 0 ? "active" : ""}"
            >

                <span>

                    ${group.name}

                </span>

                <i class="fa-solid fa-chevron-down"></i>

            </button>


            <div
                class="option-group-content
                ${groupIndex === 0 ? "active" : ""}"
            ></div>

        `;


        const header =
            groupElement.querySelector(
                ".option-group-header"
            );


        const content =
            groupElement.querySelector(
                ".option-group-content"
            );


        group.options.forEach(option => {


            const optionButton =
                document.createElement("button");


            optionButton.className =
                "service-option";


            optionButton.innerHTML = `

                <span class="service-option-check">

                    <i class="fa-solid fa-check"></i>

                </span>


                <span class="service-option-name">

                    ${option.name}

                </span>


                <strong>

                    ${formatPrice(option)}

                </strong>

            `;


            optionButton.addEventListener(
                "click",
                () => {

                    selectOption(
                        optionButton,
                        group,
                        option
                    );

                }
            );


            content.appendChild(optionButton);

        });



        header.addEventListener("click", () => {

            header.classList.toggle("active");

            content.classList.toggle("active");

        });


        optionGroups.appendChild(groupElement);

    });

}



/* =====================================================
   SELECT OPTION
===================================================== */

function selectOption(button, group, option) {


    document
        .querySelectorAll(".service-option")
        .forEach(item => {

            item.classList.remove("selected");

        });


    button.classList.add("selected");


    selectedOption = {

        serviceId: selectedService.id,

        serviceTitle: selectedService.title,

        group: group.name,

        option: option.name,

        price: option.price,

        priceText: formatPrice(option),

        duration:
            option.duration ||
            "Duration depends on service"

    };


    document.getElementById(
        "selectedVariantName"
    ).textContent =

        `${group.name} • ${option.name}`;


    document.getElementById(
        "selectedPrice"
    ).textContent =

        formatPrice(option);


    document.getElementById(
        "selectedDuration"
    ).textContent =

        option.duration ||
        "Duration depends on service";


    modalBookButton.disabled = false;

}



/* =====================================================
   FILTER SERVICES
===================================================== */

document
    .querySelectorAll(".service-filter")
    .forEach(button => {


        button.addEventListener("click", () => {


            document
                .querySelectorAll(".service-filter")
                .forEach(item => {

                    item.classList.remove("active");

                });


            button.classList.add("active");


            renderServices(
                button.dataset.filter
            );

        });

    });



/* =====================================================
   ADD TO APPOINTMENT
===================================================== */

modalBookButton.addEventListener("click", () => {


    if (!selectedOption) return;


    console.log(
        "Selected Service:",
        selectedOption
    );


    /*
       NEXT STEP:

       This selectedOption object will be
       sent to the appointment form.

       Example:

       {
           serviceTitle: "Facials",
           group: "Premium Facials",
           option: "Diamond",
           price: 4600
       }
    */


    closeModal();


    const appointmentSection =
        document.getElementById("appointment");


    if (appointmentSection) {

        appointmentSection.scrollIntoView({

            behavior: "smooth"

        });

    }

});



/* =====================================================
   CLOSE MODAL
===================================================== */

function closeModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


modalClose.addEventListener(
    "click",
    closeModal
);


modalOverlay.addEventListener(
    "click",
    closeModal
);


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

    }

});



/* =====================================================
   INITIAL RENDER
===================================================== */

renderServices();


});