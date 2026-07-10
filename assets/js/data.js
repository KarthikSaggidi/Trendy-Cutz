/* =====================================================
   TRENDY CUTZ
   CENTRAL SALON DATA

   This file is shared by:

   services.js
   offers.js
   booking.js
===================================================== */


/* =====================================================
   SALON SERVICES
===================================================== */

const salonServices = [


    /* =================================================
       HAIR SERVICES
    ================================================= */

    {
        id: "haircut",

        name: "Haircut & Styling",

        shortDescription:
            "Professional haircuts and styling personalized to your look.",

        description:
            "Experience precision cutting and professional styling designed according to your face shape, hair texture and personal preference.",

        category: "hair",

        gender: "Any",

        icon: "fa-solid fa-scissors",

        image:
            "assets/images/services/haircut.jpg",

        variants: [

            {
                id: "mens-classic-haircut",

                name: "Men's Classic Haircut",

                price: 299,

                duration: 30,

                gender: "Men",

                products: [
                    "Professional Shampoo",
                    "Hair Conditioner",
                    "Styling Product"
                ],

                process: [
                    "Hair consultation",
                    "Hair wash",
                    "Precision haircut",
                    "Blow dry",
                    "Final styling"
                ]
            },

            {
                id: "mens-premium-haircut",

                name: "Men's Premium Haircut",

                price: 499,

                duration: 45,

                gender: "Men",

                products: [
                    "Premium Shampoo",
                    "Premium Conditioner",
                    "Hair Serum",
                    "Professional Styling Product"
                ],

                process: [
                    "Professional consultation",
                    "Premium hair wash",
                    "Precision haircut",
                    "Hair conditioning",
                    "Blow dry",
                    "Professional styling"
                ]
            },

            {
                id: "womens-basic-haircut",

                name: "Women's Basic Haircut",

                price: 499,

                duration: 45,

                gender: "Women",

                products: [
                    "Professional Shampoo",
                    "Conditioner",
                    "Hair Serum"
                ],

                process: [
                    "Hair consultation",
                    "Hair wash",
                    "Professional haircut",
                    "Blow dry",
                    "Basic styling"
                ]
            },

            {
                id: "womens-premium-haircut",

                name: "Women's Premium Haircut",

                price: 799,

                duration: 60,

                gender: "Women",

                products: [
                    "Premium Shampoo",
                    "Hair Mask",
                    "Premium Conditioner",
                    "Hair Serum"
                ],

                process: [
                    "Detailed consultation",
                    "Premium hair wash",
                    "Precision haircut",
                    "Hair conditioning",
                    "Professional blow dry",
                    "Premium styling"
                ]
            },

            {
                id: "kids-haircut",

                name: "Kids Haircut",

                price: 249,

                duration: 30,

                gender: "Any",

                products: [
                    "Gentle Shampoo",
                    "Child-Safe Styling Product"
                ],

                process: [
                    "Style consultation",
                    "Hair preparation",
                    "Professional haircut",
                    "Final styling"
                ]
            }

        ]

    },


    /* =================================================
       HAIR STYLING
    ================================================= */

    {
        id: "hair-styling",

        name: "Hair Styling",

        shortDescription:
            "Professional styling for everyday looks and special occasions.",

        description:
            "Transform your hairstyle with professional styling techniques and premium products.",

        category: "hair",

        gender: "Any",

        icon: "fa-solid fa-wand-magic-sparkles",

        image:
            "assets/images/services/hair-styling.jpg",

        variants: [

            {
                id: "basic-hair-styling",

                name: "Basic Hair Styling",

                price: 399,

                duration: 30,

                gender: "Any",

                products: [
                    "Styling Cream",
                    "Hair Spray"
                ],

                process: [
                    "Hair consultation",
                    "Hair preparation",
                    "Professional styling",
                    "Finishing"
                ]
            },

            {
                id: "premium-hair-styling",

                name: "Premium Hair Styling",

                price: 699,

                duration: 60,

                gender: "Any",

                products: [
                    "Premium Styling Serum",
                    "Heat Protection Spray",
                    "Professional Hair Spray"
                ],

                process: [
                    "Style consultation",
                    "Hair preparation",
                    "Heat protection",
                    "Advanced styling",
                    "Professional finishing"
                ]
            }

        ]

    },


    /* =================================================
       HAIR WASH & BLOW DRY
    ================================================= */

    {
        id: "hair-wash-blow-dry",

        name: "Hair Wash & Blow Dry",

        shortDescription:
            "Refreshing professional hair wash with smooth blow-dry styling.",

        description:
            "Enjoy a refreshing hair cleansing experience followed by professional blow-dry styling.",

        category: "hair",

        gender: "Any",

        icon: "fa-solid fa-wind",

        image:
            "assets/images/services/hair-wash.jpg",

        variants: [

            {
                id: "basic-hair-wash",

                name: "Basic Hair Wash",

                price: 199,

                duration: 20,

                gender: "Any",

                products: [
                    "Professional Shampoo",
                    "Conditioner"
                ],

                process: [
                    "Hair rinse",
                    "Shampoo cleansing",
                    "Conditioning",
                    "Towel dry"
                ]
            },

            {
                id: "premium-blow-dry",

                name: "Premium Wash & Blow Dry",

                price: 499,

                duration: 45,

                gender: "Any",

                products: [
                    "Premium Shampoo",
                    "Premium Conditioner",
                    "Heat Protection Serum"
                ],

                process: [
                    "Hair analysis",
                    "Premium cleansing",
                    "Conditioning",
                    "Heat protection",
                    "Professional blow dry"
                ]
            }

        ]

    },


    /* =================================================
       BEARD SERVICES
    ================================================= */

    {
        id: "beard-grooming",

        name: "Beard Grooming",

        shortDescription:
            "Professional beard trimming, shaping and premium grooming.",

        description:
            "Maintain a sharp and professional appearance with expert beard grooming.",

        category: "grooming",

        gender: "Men",

        icon: "fa-solid fa-user-tie",

        image:
            "assets/images/services/beard.jpg",

        variants: [

            {
                id: "basic-beard-trim",

                name: "Basic Beard Trim",

                price: 199,

                duration: 20,

                gender: "Men",

                products: [
                    "Beard Styling Product"
                ],

                process: [
                    "Beard consultation",
                    "Trimming",
                    "Shape correction",
                    "Final styling"
                ]
            },

            {
                id: "premium-beard-styling",

                name: "Premium Beard Styling",

                price: 399,

                duration: 40,

                gender: "Men",

                products: [
                    "Beard Shampoo",
                    "Beard Oil",
                    "Premium Styling Balm"
                ],

                process: [
                    "Beard consultation",
                    "Beard cleansing",
                    "Professional trimming",
                    "Precision shaping",
                    "Beard oil application",
                    "Premium styling"
                ]
            },

            {
                id: "clean-shave",

                name: "Clean Shave",

                price: 149,

                duration: 20,

                gender: "Men",

                products: [
                    "Shaving Cream",
                    "After Shave Lotion"
                ],

                process: [
                    "Skin preparation",
                    "Professional shaving",
                    "Cold towel",
                    "After shave application"
                ]
            }

        ]

    },


    /* =================================================
       FACIAL
    ================================================= */

    {
        id: "facial",

        name: "Facial Treatments",

        shortDescription:
            "Refreshing facial treatments for healthy and glowing skin.",

        description:
            "Professional facial treatments designed to cleanse, nourish and rejuvenate your skin.",

        category: "beauty",

        gender: "Any",

        icon: "fa-solid fa-spa",

        image:
            "assets/images/services/facial.jpg",

        variants: [

            {
                id: "basic-facial",

                name: "Basic Facial",

                price: 699,

                duration: 45,

                gender: "Any",

                products: [
                    "Face Cleanser",
                    "Scrub",
                    "Massage Cream",
                    "Face Pack"
                ],

                process: [
                    "Skin analysis",
                    "Face cleansing",
                    "Exfoliation",
                    "Face massage",
                    "Face pack",
                    "Moisturizing"
                ]
            },

            {
                id: "premium-facial",

                name: "Premium Facial",

                price: 1299,

                duration: 75,

                gender: "Any",

                products: [
                    "Premium Cleanser",
                    "Professional Scrub",
                    "Massage Serum",
                    "Premium Face Pack",
                    "Skin Moisturizer"
                ],

                process: [
                    "Detailed skin consultation",
                    "Deep cleansing",
                    "Professional exfoliation",
                    "Steam treatment",
                    "Blackhead removal",
                    "Relaxing facial massage",
                    "Premium face pack",
                    "Skin hydration"
                ]
            },

            {
                id: "luxury-facial",

                name: "Luxury Facial",

                price: 1999,

                duration: 90,

                gender: "Any",

                products: [
                    "Luxury Cleanser",
                    "Premium Exfoliating Serum",
                    "Professional Skin Serum",
                    "Luxury Face Mask",
                    "Premium Moisturizer"
                ],

                process: [
                    "Advanced skin consultation",
                    "Deep skin cleansing",
                    "Premium exfoliation",
                    "Steam therapy",
                    "Skin extraction",
                    "Extended facial massage",
                    "Luxury serum treatment",
                    "Premium face mask",
                    "Skin hydration",
                    "Finishing treatment"
                ]
            }

        ]

    },


    /* =================================================
       FACE CLEANUP
    ================================================= */

    {
        id: "face-cleanup",

        name: "Face Cleanup",

        shortDescription:
            "Quick and effective skincare treatment for fresh-looking skin.",

        description:
            "Remove impurities and refresh your skin with professional cleanup treatments.",

        category: "beauty",

        gender: "Any",

        icon: "fa-solid fa-sparkles",

        image:
            "assets/images/services/cleanup.jpg",

        variants: [

            {
                id: "basic-cleanup",

                name: "Basic Cleanup",

                price: 499,

                duration: 35,

                gender: "Any",

                products: [
                    "Face Cleanser",
                    "Scrub",
                    "Face Pack"
                ],

                process: [
                    "Skin cleansing",
                    "Exfoliation",
                    "Steam",
                    "Face pack"
                ]
            },

            {
                id: "premium-cleanup",

                name: "Premium Cleanup",

                price: 899,

                duration: 60,

                gender: "Any",

                products: [
                    "Premium Cleanser",
                    "Professional Scrub",
                    "Skin Serum",
                    "Premium Face Pack"
                ],

                process: [
                    "Skin analysis",
                    "Deep cleansing",
                    "Professional exfoliation",
                    "Steam treatment",
                    "Blackhead removal",
                    "Skin serum",
                    "Premium face pack"
                ]
            }

        ]

    },


    /* =================================================
       HAIR SPA
    ================================================= */

    {
        id: "hair-spa",

        name: "Hair Spa",

        shortDescription:
            "Deep nourishment and conditioning treatments for healthier hair.",

        description:
            "Restore moisture, strength and shine with professional hair spa treatments.",

        category: "treatment",

        gender: "Any",

        icon: "fa-solid fa-spa",

        image:
            "assets/images/services/hair-spa.jpg",

        variants: [

            {
                id: "basic-hair-spa",

                name: "Basic Hair Spa",

                price: 899,

                duration: 60,

                gender: "Any",

                products: [
                    "Professional Shampoo",
                    "Hair Spa Cream",
                    "Conditioner"
                ],

                process: [
                    "Hair analysis",
                    "Hair wash",
                    "Spa cream application",
                    "Hair massage",
                    "Steam treatment",
                    "Hair rinse"
                ]
            },

            {
                id: "premium-hair-spa",

                name: "Premium Hair Spa",

                price: 1499,

                duration: 90,

                gender: "Any",

                products: [
                    "Premium Shampoo",
                    "Professional Hair Mask",
                    "Hair Serum",
                    "Premium Conditioner"
                ],

                process: [
                    "Professional hair analysis",
                    "Premium cleansing",
                    "Hair mask application",
                    "Extended scalp massage",
                    "Steam therapy",
                    "Conditioning",
                    "Hair serum application",
                    "Blow dry"
                ]
            }

        ]

    },


    /* =================================================
       HAIR COLOUR
    ================================================= */

    {
        id: "hair-colour",

        name: "Hair Colour",

        shortDescription:
            "Professional colouring services using premium hair colour products.",

        description:
            "Transform your appearance with professional hair colouring services.",

        category: "colour",

        gender: "Any",

        icon: "fa-solid fa-palette",

        image:
            "assets/images/services/hair-colour.jpg",

        variants: [

            {
                id: "root-touchup",

                name: "Root Touch Up",

                price: 999,

                duration: 60,

                gender: "Any",

                products: [
                    "Professional Hair Colour",
                    "Colour Protection Shampoo"
                ],

                process: [
                    "Colour consultation",
                    "Colour selection",
                    "Root colour application",
                    "Processing",
                    "Hair wash",
                    "Final styling"
                ]
            },

            {
                id: "hair-highlights",

                name: "Hair Highlights",

                price: 1999,

                duration: 120,

                gender: "Any",

                products: [
                    "Premium Hair Colour",
                    "Professional Developer",
                    "Colour Protection Shampoo"
                ],

                process: [
                    "Hair consultation",
                    "Colour selection",
                    "Section preparation",
                    "Highlight application",
                    "Processing",
                    "Hair cleansing",
                    "Conditioning",
                    "Professional styling"
                ]
            },

            {
                id: "global-hair-colour",

                name: "Global Hair Colour",

                price: 2999,

                duration: 150,

                gender: "Any",

                products: [
                    "Premium Global Hair Colour",
                    "Professional Developer",
                    "Colour Protection Shampoo",
                    "Colour Protection Conditioner"
                ],

                process: [
                    "Detailed colour consultation",
                    "Hair analysis",
                    "Colour preparation",
                    "Professional application",
                    "Processing",
                    "Colour-safe cleansing",
                    "Deep conditioning",
                    "Professional styling"
                ]
            }

        ]

    },


    /* =================================================
       HAIR TREATMENTS
    ================================================= */

    {
        id: "advanced-hair-treatment",

        name: "Advanced Hair Treatments",

        shortDescription:
            "Professional solutions for hair fall, dandruff and damaged hair.",

        description:
            "Advanced professional treatments designed to improve hair and scalp health.",

        category: "treatment",

        gender: "Any",

        icon: "fa-solid fa-leaf",

        image:
            "assets/images/services/hair-treatment.jpg",

        variants: [

            {
                id: "dandruff-treatment",

                name: "Dandruff Treatment",

                price: 1199,

                duration: 75,

                gender: "Any",

                products: [
                    "Anti-Dandruff Shampoo",
                    "Scalp Treatment Serum",
                    "Professional Conditioner"
                ],

                process: [
                    "Scalp analysis",
                    "Deep cleansing",
                    "Scalp treatment application",
                    "Professional massage",
                    "Steam treatment",
                    "Hair wash"
                ]
            },

            {
                id: "hair-fall-treatment",

                name: "Hair Fall Treatment",

                price: 1499,

                duration: 90,

                gender: "Any",

                products: [
                    "Hair Fall Control Shampoo",
                    "Scalp Serum",
                    "Professional Hair Mask"
                ],

                process: [
                    "Hair and scalp analysis",
                    "Professional cleansing",
                    "Treatment application",
                    "Scalp massage",
                    "Steam therapy",
                    "Hair mask",
                    "Serum application"
                ]
            },

            {
                id: "keratin-treatment",

                name: "Keratin Treatment",

                price: 3999,

                duration: 180,

                gender: "Any",

                products: [
                    "Clarifying Shampoo",
                    "Professional Keratin Treatment",
                    "Keratin Protection Serum"
                ],

                process: [
                    "Hair consultation",
                    "Deep cleansing",
                    "Hair drying",
                    "Keratin application",
                    "Processing",
                    "Professional ironing",
                    "Final treatment"
                ]
            },

            {
                id: "hair-smoothening",

                name: "Hair Smoothening",

                price: 4499,

                duration: 210,

                gender: "Any",

                products: [
                    "Professional Smoothening Cream",
                    "Neutralizer",
                    "Hair Protection Serum"
                ],

                process: [
                    "Professional consultation",
                    "Hair analysis",
                    "Hair preparation",
                    "Smoothening application",
                    "Processing",
                    "Professional ironing",
                    "Neutralizing treatment",
                    "Hair conditioning",
                    "Final styling"
                ]
            }

        ]

    },


    /* =================================================
       MANICURE & PEDICURE
    ================================================= */

    {
        id: "hand-foot-care",

        name: "Manicure & Pedicure",

        shortDescription:
            "Professional hand and foot care for complete relaxation.",

        description:
            "Relax and refresh with professional manicure and pedicure treatments.",

        category: "beauty",

        gender: "Any",

        icon: "fa-solid fa-hand-sparkles",

        image:
            "assets/images/services/manicure-pedicure.jpg",

        variants: [

            {
                id: "basic-manicure",

                name: "Basic Manicure",

                price: 499,

                duration: 40,

                gender: "Any",

                products: [
                    "Hand Soak",
                    "Scrub",
                    "Massage Cream"
                ],

                process: [
                    "Hand soaking",
                    "Nail shaping",
                    "Cuticle care",
                    "Hand scrub",
                    "Hand massage"
                ]
            },

            {
                id: "premium-manicure",

                name: "Premium Manicure",

                price: 799,

                duration: 60,

                gender: "Any",

                products: [
                    "Premium Hand Soak",
                    "Professional Scrub",
                    "Hand Mask",
                    "Premium Massage Cream"
                ],

                process: [
                    "Premium hand soak",
                    "Professional nail shaping",
                    "Cuticle treatment",
                    "Deep exfoliation",
                    "Hand mask",
                    "Extended hand massage"
                ]
            },

            {
                id: "basic-pedicure",

                name: "Basic Pedicure",

                price: 599,

                duration: 50,

                gender: "Any",

                products: [
                    "Foot Soak",
                    "Foot Scrub",
                    "Massage Cream"
                ],

                process: [
                    "Foot soaking",
                    "Nail shaping",
                    "Cuticle care",
                    "Foot exfoliation",
                    "Foot massage"
                ]
            },

            {
                id: "premium-pedicure",

                name: "Premium Pedicure",

                price: 999,

                duration: 75,

                gender: "Any",

                products: [
                    "Premium Foot Soak",
                    "Professional Foot Scrub",
                    "Foot Mask",
                    "Premium Massage Cream"
                ],

                process: [
                    "Premium foot soak",
                    "Professional nail shaping",
                    "Cuticle treatment",
                    "Deep foot exfoliation",
                    "Foot mask",
                    "Extended foot massage"
                ]
            }

        ]

    }

];


/* =====================================================
   SALON COMBOS / OFFERS
===================================================== */

const salonCombos = [

    {
        id: "gentleman-essential",

        name: "Gentleman's Essential",

        subtitle:
            "Complete everyday grooming package",

        gender: "Men",

        icon: "fa-solid fa-user-tie",

        image:
            "assets/images/offers/gentleman.jpg",

        originalPrice: 847,

        offerPrice: 599,

        duration: 75,

        services: [
            "Men's Classic Haircut",
            "Basic Beard Trim",
            "Basic Hair Wash"
        ],

        description:
            "The essential grooming combination for a fresh and professional appearance."
    },


    {
        id: "premium-grooming",

        name: "Premium Grooming",

        subtitle:
            "Premium styling and skincare experience",

        gender: "Men",

        icon: "fa-solid fa-crown",

        image:
            "assets/images/offers/premium-grooming.jpg",

        originalPrice: 1597,

        offerPrice: 1199,

        duration: 130,

        services: [
            "Men's Premium Haircut",
            "Premium Beard Styling",
            "Basic Facial"
        ],

        description:
            "A complete premium grooming experience combining hair, beard and skincare."
    },


    {
        id: "ladies-refresh",

        name: "Ladies Refresh",

        subtitle:
            "Refresh your hair and restore its natural beauty",

        gender: "Women",

        icon: "fa-solid fa-spa",

        image:
            "assets/images/offers/ladies-refresh.jpg",

        originalPrice: 2497,

        offerPrice: 1799,

        duration: 150,

        services: [
            "Women's Basic Haircut",
            "Basic Hair Spa",
            "Premium Wash & Blow Dry"
        ],

        description:
            "A refreshing combination designed to improve your hair health and style."
    },


    {
        id: "beauty-glow",

        name: "Beauty Glow",

        subtitle:
            "Complete professional beauty care package",

        gender: "Any",

        icon: "fa-solid fa-sparkles",

        image:
            "assets/images/offers/beauty-glow.jpg",

        originalPrice: 3097,

        offerPrice: 2299,

        duration: 195,

        services: [
            "Premium Facial",
            "Premium Manicure",
            "Premium Pedicure"
        ],

        description:
            "A premium beauty treatment combination for refreshed and glowing skin."
    },


    {
        id: "hair-transformation",

        name: "Hair Transformation",

        subtitle:
            "Complete premium hair makeover experience",

        gender: "Any",

        icon: "fa-solid fa-wand-magic-sparkles",

        image:
            "assets/images/offers/hair-transformation.jpg",

        originalPrice: 5297,

        offerPrice: 3999,

        duration: 270,

        services: [
            "Premium Haircut",
            "Hair Highlights",
            "Premium Hair Spa"
        ],

        description:
            "Transform your appearance with professional cutting, colouring and hair treatment."
    },


    {
        id: "complete-makeover",

        name: "Complete Makeover",

        subtitle:
            "The ultimate Trendy Cutz salon experience",

        gender: "Any",

        icon: "fa-solid fa-gem",

        image:
            "assets/images/offers/complete-makeover.jpg",

        originalPrice: 6996,

        offerPrice: 4999,

        duration: 330,

        services: [
            "Premium Haircut",
            "Global Hair Colour",
            "Premium Facial",
            "Premium Hair Spa"
        ],

        description:
            "Our complete premium makeover experience combining professional hair, beauty and styling services."
    }

];


/* =====================================================
   HELPER
   GET SERVICE BY SERVICE ID
===================================================== */

function getSalonService(serviceId) {

    return salonServices.find(
        service =>
            service.id === serviceId
    );

}


/* =====================================================
   HELPER
   GET VARIANT BY VARIANT ID
===================================================== */

function getSalonServiceVariant(variantId) {

    for (
        const service
        of salonServices
    ) {

        const variant =
            service.variants.find(
                item =>
                    item.id === variantId
            );


        if (variant) {

            return {

                ...variant,

                parentServiceId:
                    service.id,

                parentServiceName:
                    service.name,

                category:
                    service.category,

                icon:
                    service.icon

            };

        }

    }


    return null;

}


/* =====================================================
   HELPER
   GET COMBO
===================================================== */

function getSalonCombo(comboId) {

    return salonCombos.find(
        combo =>
            combo.id === comboId
    );

}


/* =====================================================
   HELPER
   GET ALL VARIANTS
===================================================== */

function getAllSalonServiceVariants() {

    return salonServices.flatMap(

        service =>

            service.variants.map(

                variant => ({

                    ...variant,

                    parentServiceId:
                        service.id,

                    parentServiceName:
                        service.name,

                    category:
                        service.category,

                    icon:
                        service.icon

                })

            )

    );

}


/* =====================================================
   HELPER
   FORMAT PRICE
===================================================== */

function formatSalonPrice(price) {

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
   HELPER
   FORMAT DURATION
===================================================== */

function formatSalonDuration(minutes) {

    if (!minutes) {

        return "0 min";

    }


    if (minutes < 60) {

        return `${minutes} min`;

    }


    const hours =
        Math.floor(minutes / 60);


    const remainingMinutes =
        minutes % 60;


    if (!remainingMinutes) {

        return `${hours} hr`;

    }


    return `${hours} hr ${remainingMinutes} min`;

}