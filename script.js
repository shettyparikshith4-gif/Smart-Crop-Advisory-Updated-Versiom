const languageSelect =
    document.getElementById("languageSelect");

const farmerForm =
    document.getElementById("farmerForm");

const advisoryForm =
    document.getElementById("advisoryForm");


const translations = {

    en: {

        language: "Language",
        dashboard: "Dashboard",
        farmerRegistration: "Farmer Registration",
        smartAdvisory: "Smart Crop Advisory",
        viewHistory: "View History",
        searchFarmer: "Search Farmer",
        about: "About",

        smartAgriculture: "SMART AGRICULTURE",

        welcomeText:
            "Welcome to the Smart Crop Advisory System",

        systemReady:
            "● System Ready",

        farmerSupport:
            "Farmer Decision Support",

        heroTitle:
            "Better farm data. Better crop decisions.",

        heroDescription:
            "Analyse farm conditions, nutrients and budget to receive a simple crop recommendation.",

        generateAdvisory:
            "Generate Crop Advisory",

        totalRecords:
            "Total Records",

        registeredFarmers:
            "Registered Farmers",

        cropAdvisories:
            "Crop Advisories",

        quickAccess:
            "Quick Access",

        farmerCardText:
            "Register farmer and land details.",

        advisoryCardText:
            "Generate crop, fertilizer and budget advice.",

        historyCardText:
            "View saved farmer and advisory records.",

        searchCardText:
            "Find a saved farmer using their name.",

        registrationDescription:
            "Enter farmer and land details.",

        farmerName:
            "Farmer Name",

        location:
            "Location",

        phoneNumber:
            "Phone Number",

        landArea:
            "Land Area (Acres)",

        registerFarmer:
            "Register Farmer",

        advisoryDescription:
            "Enter farm conditions and your available farming budget.",

        soilType:
            "Soil Type",

        season:
            "Season",

        availableBudget:
            "Available Budget (₹)",

        rainfall:
            "Rainfall (mm)",

        temperature:
            "Temperature (°C)",

        soilPH:
            "Soil pH",

        waterAvailability:
            "Water Availability",

        recommendationGenerated:
            "RECOMMENDATION GENERATED",

        advisoryResult:
            "Crop Advisory Result",

        recommendedCrop:
            "Recommended Crop",

        alternativeCrops:
            "Alternative Crops",

        fertilizerAdvice:
            "Fertilizer Advice",

        irrigationAdvice:
            "Irrigation Advice",

        npkStatus:
            "NPK Status",

        phAdvice:
            "Soil pH Advice",

        budgetAnalysis:
            "Budget Analysis",

        seedCost:
            "Seed / Planting Cost",

        fertilizerCost:
            "Fertilizer Cost",

        irrigationCost:
            "Irrigation Cost",

        labourCost:
            "Labour Cost",

        otherExpenses:
            "Other Expenses",

        totalEstimatedCost:
            "Total Estimated Cost",

        budgetDisclaimer:
            "Budget figures are prototype estimates and may vary depending on location and current market prices.",

        clearHistory:
            "Clear History",

        search:
            "Search",

        purpose:
            "Purpose",

        purposeDescription:
            "Help small and marginal farmers make better crop decisions.",

        features:
            "Features",

        featuresDescription:
            "Crop recommendation, fertilizer guidance, irrigation guidance, multilingual support and budget estimation.",

        languages:
            "Languages",

        technology:
            "Technology"

    },


    kn: {

        language: "ಭಾಷೆ",
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        farmerRegistration: "ರೈತ ನೋಂದಣಿ",
        smartAdvisory: "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಸಲಹೆ",
        viewHistory: "ಇತಿಹಾಸ ವೀಕ್ಷಿಸಿ",
        searchFarmer: "ರೈತರನ್ನು ಹುಡುಕಿ",
        about: "ಮಾಹಿತಿ",

        smartAgriculture:
            "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ",

        welcomeText:
            "ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಸಲಹೆ ವ್ಯವಸ್ಥೆಗೆ ಸ್ವಾಗತ",

        systemReady:
            "● ವ್ಯವಸ್ಥೆ ಸಿದ್ಧವಾಗಿದೆ",

        farmerSupport:
            "ರೈತ ನಿರ್ಧಾರ ಸಹಾಯ",

        heroTitle:
            "ಉತ್ತಮ ಕೃಷಿ ಮಾಹಿತಿ. ಉತ್ತಮ ಬೆಳೆ ನಿರ್ಧಾರ.",

        heroDescription:
            "ಮಣ್ಣು, ಪೋಷಕಾಂಶ ಮತ್ತು ಬಜೆಟ್ ಆಧರಿಸಿ ಸೂಕ್ತ ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಿರಿ.",

        generateAdvisory:
            "ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಿರಿ",

        totalRecords:
            "ಒಟ್ಟು ದಾಖಲೆಗಳು",

        registeredFarmers:
            "ನೋಂದಾಯಿತ ರೈತರು",

        cropAdvisories:
            "ಬೆಳೆ ಸಲಹೆಗಳು",

        quickAccess:
            "ತ್ವರಿತ ಸೇವೆಗಳು",

        farmerCardText:
            "ರೈತ ಮತ್ತು ಜಮೀನಿನ ವಿವರಗಳನ್ನು ನೋಂದಾಯಿಸಿ.",

        advisoryCardText:
            "ಬೆಳೆ, ರಸಗೊಬ್ಬರ ಮತ್ತು ಬಜೆಟ್ ಸಲಹೆ ಪಡೆಯಿರಿ.",

        historyCardText:
            "ಉಳಿಸಿದ ದಾಖಲೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",

        searchCardText:
            "ರೈತರ ಹೆಸರಿನಿಂದ ದಾಖಲೆ ಹುಡುಕಿ.",

        registrationDescription:
            "ರೈತ ಮತ್ತು ಜಮೀನಿನ ವಿವರ ನಮೂದಿಸಿ.",

        farmerName:
            "ರೈತರ ಹೆಸರು",

        location:
            "ಸ್ಥಳ",

        phoneNumber:
            "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",

        landArea:
            "ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)",

        registerFarmer:
            "ರೈತನನ್ನು ನೋಂದಾಯಿಸಿ",

        advisoryDescription:
            "ಕೃಷಿ ಪರಿಸ್ಥಿತಿ ಮತ್ತು ಲಭ್ಯ ಬಜೆಟ್ ನಮೂದಿಸಿ.",

        soilType:
            "ಮಣ್ಣಿನ ಪ್ರಕಾರ",

        season:
            "ಋತು",

        availableBudget:
            "ಲಭ್ಯ ಬಜೆಟ್ (₹)",

        rainfall:
            "ಮಳೆ ಪ್ರಮಾಣ (mm)",

        temperature:
            "ತಾಪಮಾನ (°C)",

        soilPH:
            "ಮಣ್ಣಿನ pH",

        waterAvailability:
            "ನೀರಿನ ಲಭ್ಯತೆ",

        recommendationGenerated:
            "ಸಲಹೆ ಸಿದ್ಧವಾಗಿದೆ",

        advisoryResult:
            "ಬೆಳೆ ಸಲಹೆಯ ಫಲಿತಾಂಶ",

        recommendedCrop:
            "ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆ",

        alternativeCrops:
            "ಪರ್ಯಾಯ ಬೆಳೆಗಳು",

        fertilizerAdvice:
            "ರಸಗೊಬ್ಬರ ಸಲಹೆ",

        irrigationAdvice:
            "ನೀರಾವರಿ ಸಲಹೆ",

        npkStatus:
            "NPK ಸ್ಥಿತಿ",

        phAdvice:
            "ಮಣ್ಣಿನ pH ಸಲಹೆ",

        budgetAnalysis:
            "ಬಜೆಟ್ ವಿಶ್ಲೇಷಣೆ",

        seedCost:
            "ಬೀಜ / ನೆಡುವ ವೆಚ್ಚ",

        fertilizerCost:
            "ರಸಗೊಬ್ಬರ ವೆಚ್ಚ",

        irrigationCost:
            "ನೀರಾವರಿ ವೆಚ್ಚ",

        labourCost:
            "ಕಾರ್ಮಿಕ ವೆಚ್ಚ",

        otherExpenses:
            "ಇತರೆ ವೆಚ್ಚಗಳು",

        totalEstimatedCost:
            "ಒಟ್ಟು ಅಂದಾಜು ವೆಚ್ಚ",

        budgetDisclaimer:
            "ಈ ಬಜೆಟ್ ಅಂದಾಜುಗಳು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ. ನಿಜವಾದ ವೆಚ್ಚ ಸ್ಥಳ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಬೆಲೆಯ ಮೇಲೆ ಬದಲಾಗಬಹುದು.",

        clearHistory:
            "ಇತಿಹಾಸ ಅಳಿಸಿ",

        search:
            "ಹುಡುಕಿ",

        purpose:
            "ಉದ್ದೇಶ",

        purposeDescription:
            "ಸಣ್ಣ ಮತ್ತು ಅಲ್ಪ ಭೂಮಿಯ ರೈತರಿಗೆ ಉತ್ತಮ ಬೆಳೆ ನಿರ್ಧಾರ ಮಾಡಲು ಸಹಾಯ ಮಾಡುವುದು.",

        features:
            "ವೈಶಿಷ್ಟ್ಯಗಳು",

        featuresDescription:
            "ಬೆಳೆ ಸಲಹೆ, ರಸಗೊಬ್ಬರ ಸಲಹೆ, ನೀರಾವರಿ ಸಲಹೆ, ಬಹುಭಾಷಾ ಬೆಂಬಲ ಮತ್ತು ಬಜೆಟ್ ಅಂದಾಜು.",

        languages:
            "ಭಾಷೆಗಳು",

        technology:
            "ತಂತ್ರಜ್ಞಾನ"

    },


    hi: {

        language: "भाषा",
        dashboard: "डैशबोर्ड",
        farmerRegistration: "किसान पंजीकरण",
        smartAdvisory: "स्मार्ट फसल सलाह",
        viewHistory: "इतिहास देखें",
        searchFarmer: "किसान खोजें",
        about: "जानकारी",

        smartAgriculture:
            "स्मार्ट कृषि",

        welcomeText:
            "स्मार्ट फसल सलाह प्रणाली में आपका स्वागत है",

        systemReady:
            "● सिस्टम तैयार है",

        farmerSupport:
            "किसान निर्णय सहायता",

        heroTitle:
            "बेहतर कृषि डेटा। बेहतर फसल निर्णय।",

        heroDescription:
            "मिट्टी, पोषक तत्व और बजट के आधार पर फसल सलाह प्राप्त करें।",

        generateAdvisory:
            "फसल सलाह प्राप्त करें",

        totalRecords:
            "कुल रिकॉर्ड",

        registeredFarmers:
            "पंजीकृत किसान",

        cropAdvisories:
            "फसल सलाह",

        quickAccess:
            "त्वरित सेवाएँ",

        farmerName:
            "किसान का नाम",

        location:
            "स्थान",

        phoneNumber:
            "फोन नंबर",

        landArea:
            "भूमि क्षेत्र (एकड़)",

        registerFarmer:
            "किसान पंजीकृत करें",

        soilType:
            "मिट्टी का प्रकार",

        season:
            "मौसम",

        availableBudget:
            "उपलब्ध बजट (₹)",

        rainfall:
            "वर्षा (mm)",

        temperature:
            "तापमान (°C)",

        soilPH:
            "मिट्टी pH",

        waterAvailability:
            "पानी की उपलब्धता",

        advisoryResult:
            "फसल सलाह परिणाम",

        recommendedCrop:
            "अनुशंसित फसल",

        alternativeCrops:
            "वैकल्पिक फसलें",

        fertilizerAdvice:
            "उर्वरक सलाह",

        irrigationAdvice:
            "सिंचाई सलाह",

        npkStatus:
            "NPK स्थिति",

        phAdvice:
            "मिट्टी pH सलाह",

        budgetAnalysis:
            "बजट विश्लेषण",

        seedCost:
            "बीज / रोपण लागत",

        fertilizerCost:
            "उर्वरक लागत",

        irrigationCost:
            "सिंचाई लागत",

        labourCost:
            "श्रम लागत",

        otherExpenses:
            "अन्य खर्च",

        totalEstimatedCost:
            "कुल अनुमानित लागत",

        clearHistory:
            "इतिहास साफ करें",

        search:
            "खोजें",

        purpose:
            "उद्देश्य",

        features:
            "विशेषताएँ",

        languages:
            "भाषाएँ",

        technology:
            "तकनीक"

    },


    te: {

        language: "భాష",
        dashboard: "డాష్‌బోర్డ్",
        farmerRegistration: "రైతు నమోదు",
        smartAdvisory: "స్మార్ట్ పంట సలహా",
        viewHistory: "చరిత్ర చూడండి",
        searchFarmer: "రైతును వెతకండి",
        about: "వివరాలు",

        farmerName:
            "రైతు పేరు",

        location:
            "ప్రాంతం",

        phoneNumber:
            "ఫోన్ నంబర్",

        landArea:
            "భూమి విస్తీర్ణం (ఎకరాలు)",

        registerFarmer:
            "రైతును నమోదు చేయండి",

        soilType:
            "నేల రకం",

        season:
            "సీజన్",

        availableBudget:
            "అందుబాటులో ఉన్న బడ్జెట్ (₹)",

        rainfall:
            "వర్షపాతం (mm)",

        temperature:
            "ఉష్ణోగ్రత (°C)",

        soilPH:
            "నేల pH",

        waterAvailability:
            "నీటి లభ్యత",

        recommendedCrop:
            "సిఫార్సు చేసిన పంట",

        alternativeCrops:
            "ప్రత్యామ్నాయ పంటలు",

        fertilizerAdvice:
            "ఎరువు సలహా",

        irrigationAdvice:
            "నీటిపారుదల సలహా",

        budgetAnalysis:
            "బడ్జెట్ విశ్లేషణ",

        seedCost:
            "విత్తన ఖర్చు",

        fertilizerCost:
            "ఎరువు ఖర్చు",

        irrigationCost:
            "నీటిపారుదల ఖర్చు",

        labourCost:
            "కూలీ ఖర్చు",

        otherExpenses:
            "ఇతర ఖర్చులు",

        totalEstimatedCost:
            "మొత్తం అంచనా ఖర్చు",

        clearHistory:
            "చరిత్ర తొలగించండి",

        search:
            "వెతకండి"

    },


    ml: {

        language: "ഭാഷ",
        dashboard: "ഡാഷ്ബോർഡ്",
        farmerRegistration: "കർഷക രജിസ്ട്രേഷൻ",
        smartAdvisory: "സ്മാർട്ട് വിള ഉപദേശം",
        viewHistory: "ചരിത്രം കാണുക",
        searchFarmer: "കർഷകനെ തിരയുക",
        about: "വിവരം",

        farmerName:
            "കർഷകന്റെ പേര്",

        location:
            "സ്ഥലം",

        phoneNumber:
            "ഫോൺ നമ്പർ",

        landArea:
            "ഭൂമിയുടെ വിസ്തീർണം (ഏക്കർ)",

        registerFarmer:
            "കർഷകനെ രജിസ്റ്റർ ചെയ്യുക",

        soilType:
            "മണ്ണിന്റെ തരം",

        season:
            "സീസൺ",

        availableBudget:
            "ലഭ്യമായ ബജറ്റ് (₹)",

        rainfall:
            "മഴ (mm)",

        temperature:
            "താപനില (°C)",

        soilPH:
            "മണ്ണിന്റെ pH",

        waterAvailability:
            "ജല ലഭ്യത",

        recommendedCrop:
            "ശുപാർശ ചെയ്യുന്ന വിള",

        alternativeCrops:
            "മറ്റ് വിളകൾ",

        fertilizerAdvice:
            "വള നിർദേശം",

        irrigationAdvice:
            "ജലസേചന നിർദേശം",

        budgetAnalysis:
            "ബജറ്റ് വിശകലനം",

        seedCost:
            "വിത്ത് ചെലവ്",

        fertilizerCost:
            "വള ചെലവ്",

        irrigationCost:
            "ജലസേചന ചെലവ്",

        labourCost:
            "തൊഴിലാളി ചെലവ്",

        otherExpenses:
            "മറ്റ് ചെലവുകൾ",

        totalEstimatedCost:
            "ആകെ കണക്കാക്കിയ ചെലവ്",

        clearHistory:
            "ചരിത്രം മായ്ക്കുക",

        search:
            "തിരയുക"

    }

};


function translatePage() {

    const language =
        languageSelect.value;


    localStorage.setItem(
        "selectedLanguage",
        language
    );


    document
        .querySelectorAll("[data-lang]")
        .forEach(element => {

            const key =
                element.getAttribute(
                    "data-lang"
                );


            if (
                translations[language] &&
                translations[language][key]
            ) {

                element.textContent =
                    translations[language][key];

            }

            else if (
                translations.en[key]
            ) {

                element.textContent =
                    translations.en[key];

            }

        });

}


languageSelect.addEventListener(
    "change",
    translatePage
);



function openPage(pageId) {

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove(
                "active-page"
            );

        });


    document
        .getElementById(pageId)
        .classList.add(
            "active-page"
        );


    document
        .querySelectorAll(".nav-button")
        .forEach(button => {

            button.classList.remove(
                "active"
            );


            if (
                button.dataset.page ===
                pageId
            ) {

                button.classList.add(
                    "active"
                );

            }

        });


    if (
        pageId === "history"
    ) {

        displayHistory();

    }

}



document
    .querySelectorAll(".nav-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            function() {

                openPage(
                    this.dataset.page
                );

            }
        );

    });



function getRecords() {

    const saved =
        localStorage.getItem(
            "cropRecords"
        );


    return saved
        ? JSON.parse(saved)
        : [];

}



function saveRecords(records) {

    localStorage.setItem(
        "cropRecords",
        JSON.stringify(records)
    );


    updateStatistics();

}



function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        2500
    );

}



/* FARMER REGISTRATION */


farmerForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document
                .getElementById(
                    "farmerName"
                )
                .value
                .trim();


        const location =
            document
                .getElementById(
                    "farmerLocation"
                )
                .value
                .trim();


        const phone =
            document
                .getElementById(
                    "farmerPhone"
                )
                .value
                .trim();


        const land =
            Number(
                document.getElementById(
                    "farmerLand"
                ).value
            );


        if (
            !name ||
            !location ||
            !phone ||
            land <= 0
        ) {

            alert(
                "Please enter valid farmer details."
            );

            return;

        }


        const record = {

            id: Date.now(),

            type:
                "Farmer Registration",

            name,

            location,

            phone,

            land,

            date:
                new Date()
                    .toLocaleString()

        };


        const records =
            getRecords();


        records.push(record);


        saveRecords(records);


        farmerForm.reset();


        showToast(
            "Farmer registered successfully."
        );

    }
);



/* PROTOTYPE BUDGET PER ACRE */


const cropCosts = {

    Rice: {
        seed: 3500,
        fertilizer: 4500,
        irrigation: 5000,
        labour: 12000,
        other: 4000
    },

    Cotton: {
        seed: 3000,
        fertilizer: 4200,
        irrigation: 3500,
        labour: 9500,
        other: 3500
    },

    Groundnut: {
        seed: 4200,
        fertilizer: 2800,
        irrigation: 2500,
        labour: 7500,
        other: 3000
    },

    Cashew: {
        seed: 3500,
        fertilizer: 2500,
        irrigation: 2500,
        labour: 6500,
        other: 3000
    },

    Watermelon: {
        seed: 5500,
        fertilizer: 5000,
        irrigation: 5500,
        labour: 13000,
        other: 6000
    },

    Maize: {
        seed: 2500,
        fertilizer: 3000,
        irrigation: 2200,
        labour: 6000,
        other: 2500
    }

};



/* ADVISORY */


advisoryForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document
                .getElementById(
                    "advisoryName"
                )
                .value
                .trim();


        const location =
            document
                .getElementById(
                    "advisoryLocation"
                )
                .value
                .trim();


        const soil =
            document.getElementById(
                "soilType"
            ).value;


        const season =
            document.getElementById(
                "season"
            ).value;


        const land =
            Number(
                document.getElementById(
                    "landArea"
                ).value
            );


        const budget =
            Number(
                document.getElementById(
                    "availableBudget"
                ).value
            );


        const rainfall =
            Number(
                document.getElementById(
                    "rainfall"
                ).value
            );


        const temperature =
            Number(
                document.getElementById(
                    "temperature"
                ).value
            );


        const ph =
            Number(
                document.getElementById(
                    "soilPH"
                ).value
            );


        const water =
            document.getElementById(
                "waterAvailability"
            ).value;


        const nitrogen =
            Number(
                document.getElementById(
                    "nitrogen"
                ).value
            );


        const phosphorus =
            Number(
                document.getElementById(
                    "phosphorus"
                ).value
            );


        const potassium =
            Number(
                document.getElementById(
                    "potassium"
                ).value
            );


        if (
            !name ||
            !location ||
            land <= 0 ||
            budget < 0 ||
            rainfall < 0 ||
            ph < 0 ||
            ph > 14
        ) {

            alert(
                "Please enter valid values."
            );

            return;

        }


        let crop;
        let alternative;
        let suitability;
        let fertilizer;
        let irrigation;


        if (
            soil === "Alluvial" &&
            rainfall >= 1000 &&
            temperature >= 20 &&
            temperature <= 35 &&
            water === "High"
        ) {

            crop = "Rice";

            alternative =
                "Sugarcane / Maize";

            suitability =
                "Excellent";

            fertilizer =
                "Balanced NPK fertilizer with organic manure.";

            irrigation =
                "Regular irrigation and proper water management.";

        }


        else if (
            soil === "Black" &&
            rainfall >= 500 &&
            rainfall <= 1000 &&
            temperature >= 20 &&
            temperature <= 32
        ) {

            crop = "Cotton";

            alternative =
                "Soybean / Groundnut";

            suitability =
                "Very Good";

            fertilizer =
                "Nitrogen and phosphorus-based fertilizer.";

            irrigation =
                "Low to moderate irrigation.";

        }


        else if (
            soil === "Red" &&
            rainfall >= 400 &&
            rainfall <= 900 &&
            temperature >= 20 &&
            temperature <= 35
        ) {

            crop = "Groundnut";

            alternative =
                "Ragi / Maize";

            suitability =
                "Very Good";

            fertilizer =
                "Organic manure with phosphorus-rich fertilizer.";

            irrigation =
                "Moderate irrigation.";

        }


        else if (
            soil === "Laterite" &&
            rainfall >= 800 &&
            temperature >= 20 &&
            temperature <= 35
        ) {

            crop = "Cashew";

            alternative =
                "Coconut / Ragi";

            suitability =
                "Good";

            fertilizer =
                "Organic manure and potassium-rich fertilizer.";

            irrigation =
                "Moderate irrigation during dry periods.";

        }


        else if (
            soil === "Sandy" &&
            rainfall < 700 &&
            temperature >= 24
        ) {

            crop = "Watermelon";

            alternative =
                "Groundnut / Vegetables";

            suitability =
                "Good";

            fertilizer =
                "Compost and balanced fertilizer.";

            irrigation =
                "Frequent light irrigation.";

        }


        else {

            crop = "Maize";

            alternative =
                "Ragi / Pulses";

            suitability =
                "Moderate";

            fertilizer =
                "Balanced NPK fertilizer with organic manure.";

            irrigation =
                "Irrigate according to soil moisture.";

        }



        let npkAdvice = [];


        if (nitrogen < 40) {

            npkAdvice.push(
                "Nitrogen is low."
            );

        }

        else {

            npkAdvice.push(
                "Nitrogen is acceptable."
            );

        }


        if (phosphorus < 30) {

            npkAdvice.push(
                "Phosphorus is low."
            );

        }

        else {

            npkAdvice.push(
                "Phosphorus is acceptable."
            );

        }


        if (potassium < 30) {

            npkAdvice.push(
                "Potassium is low."
            );

        }

        else {

            npkAdvice.push(
                "Potassium is acceptable."
            );

        }



        let phAdvice;


        if (ph < 5.5) {

            phAdvice =
                "Soil is acidic. Consider agricultural lime.";

        }

        else if (ph > 8) {

            phAdvice =
                "Soil is alkaline. Adding organic matter may help.";

        }

        else {

            phAdvice =
                "Soil pH is suitable.";

        }



        const cost =
            cropCosts[crop];


        const seedCost =
            cost.seed * land;


        const fertilizerCost =
            cost.fertilizer * land;


        const irrigationCost =
            cost.irrigation * land;


        const labourCost =
            cost.labour * land;


        const otherCost =
            cost.other * land;


        const totalCost =
            seedCost +
            fertilizerCost +
            irrigationCost +
            labourCost +
            otherCost;



        document.getElementById(
            "recommendedCrop"
        ).textContent =
            crop;


        document.getElementById(
            "alternativeCrops"
        ).textContent =
            alternative;


        document.getElementById(
            "suitabilityBadge"
        ).textContent =
            suitability;


        document.getElementById(
            "fertilizerAdvice"
        ).textContent =
            fertilizer;


        document.getElementById(
            "irrigationAdvice"
        ).textContent =
            irrigation;


        document.getElementById(
            "npkAdvice"
        ).textContent =
            npkAdvice.join(" ");


        document.getElementById(
            "phAdvice"
        ).textContent =
            phAdvice;


        document.getElementById(
            "seedCost"
        ).textContent =
            formatMoney(seedCost);


        document.getElementById(
            "fertilizerCost"
        ).textContent =
            formatMoney(
                fertilizerCost
            );


        document.getElementById(
            "irrigationCost"
        ).textContent =
            formatMoney(
                irrigationCost
            );


        document.getElementById(
            "labourCost"
        ).textContent =
            formatMoney(
                labourCost
            );


        document.getElementById(
            "otherCost"
        ).textContent =
            formatMoney(
                otherCost
            );


        document.getElementById(
            "totalCost"
        ).textContent =
            formatMoney(
                totalCost
            );


        const budgetMessage =
            document.getElementById(
                "budgetMessage"
            );


        if (
            budget >= totalCost
        ) {

            const remaining =
                budget -
                totalCost;


            budgetMessage.className =
                "budget-message budget-sufficient";


            budgetMessage.innerHTML =
                `
                ✅ Budget is sufficient.
                Estimated remaining amount:
                <strong>
                ${formatMoney(remaining)}
                </strong>
                `;

        }

        else {

            const shortage =
                totalCost -
                budget;


            budgetMessage.className =
                "budget-message budget-insufficient";


            budgetMessage.innerHTML =
                `
                ⚠️ Available budget is short by
                <strong>
                ${formatMoney(shortage)}
                </strong>.
                Consider reducing land area or selecting a lower-cost crop.
                `;

        }


        document.getElementById(
            "resultCard"
        ).classList.remove(
            "hidden"
        );


        const record = {

            id:
                Date.now(),

            type:
                "Crop Advisory",

            name,

            location,

            land,

            soil,

            season,

            rainfall,

            temperature,

            ph,

            water,

            nitrogen,

            phosphorus,

            potassium,

            crop,

            alternative,

            suitability,

            fertilizer,

            irrigation,

            availableBudget:
                budget,

            fertilizerCost,

            totalCost,

            date:
                new Date()
                    .toLocaleString()

        };


        const records =
            getRecords();


        records.push(record);


        saveRecords(records);


        showToast(
            "Advisory generated successfully."
        );


        document.getElementById(
            "resultCard"
        ).scrollIntoView({

            behavior: "smooth"

        });

    }
);



function formatMoney(amount) {

    return (
        "₹" +
        Math.round(amount)
            .toLocaleString(
                "en-IN"
            )
    );

}



/* HISTORY */


function displayHistory() {

    const container =
        document.getElementById(
            "historyContainer"
        );


    const records =
        getRecords();


    container.innerHTML =
        "";


    if (
        records.length === 0
    ) {

        container.innerHTML =
            `
            <div class="empty-message">
                No farmer records found.
            </div>
            `;

        return;

    }


    [...records]
        .reverse()
        .forEach(record => {

            container.innerHTML +=
                createRecordCard(
                    record
                );

        });

}



function createRecordCard(record) {

    let extraDetails;


    if (
        record.type ===
        "Crop Advisory"
    ) {

        extraDetails =
            `

            <p>
                <strong>Soil:</strong>
                ${record.soil}
            </p>

            <p>
                <strong>Crop:</strong>
                ${record.crop}
            </p>

            <p>
                <strong>Available Budget:</strong>
                ${formatMoney(
                    record.availableBudget
                )}
            </p>

            <p>
                <strong>Estimated Cost:</strong>
                ${formatMoney(
                    record.totalCost
                )}
            </p>

            <p>
                <strong>Fertilizer Cost:</strong>
                ${formatMoney(
                    record.fertilizerCost
                )}
            </p>

            `;

    }

    else {

        extraDetails =
            `

            <p>
                <strong>Phone:</strong>
                ${record.phone}
            </p>

            `;

    }


    return `

        <div class="record-card">

            <div class="record-header">

                <div>

                    <h3>
                        ${record.name}
                    </h3>

                    <small>
                        ${record.date}
                    </small>

                </div>

                <span class="record-type">
                    ${record.type}
                </span>

            </div>


            <div class="record-details">

                <p>
                    <strong>Location:</strong>
                    ${record.location}
                </p>

                <p>
                    <strong>Land:</strong>
                    ${record.land} acres
                </p>

                ${extraDetails}

            </div>

        </div>

    `;

}



/* CLEAR HISTORY */


function clearHistory() {

    if (
        getRecords().length === 0
    ) {

        alert(
            "No records available."
        );

        return;

    }


    const confirmDelete =
        confirm(
            "Are you sure you want to delete all history?"
        );


    if (
        confirmDelete
    ) {

        localStorage.removeItem(
            "cropRecords"
        );


        displayHistory();


        updateStatistics();


        showToast(
            "History cleared successfully."
        );

    }

}



/* SEARCH */


function searchFarmer() {

    const text =
        document
            .getElementById(
                "searchInput"
            )
            .value
            .trim()
            .toLowerCase();


    const container =
        document.getElementById(
            "searchResults"
        );


    if (!text) {

        container.innerHTML =
            `
            <div class="empty-message">
                Enter a farmer name.
            </div>
            `;

        return;

    }


    const matches =
        getRecords()
            .filter(record =>

                record.name
                    .toLowerCase()
                    .includes(text)

            );


    container.innerHTML =
        "";


    if (
        matches.length === 0
    ) {

        container.innerHTML =
            `
            <div class="empty-message">
                Farmer not found.
            </div>
            `;

        return;

    }


    [...matches]
        .reverse()
        .forEach(record => {

            container.innerHTML +=
                createRecordCard(
                    record
                );

        });

}



/* STATISTICS */


function updateStatistics() {

    const records =
        getRecords();


    const farmers =
        records.filter(
            record =>
                record.type ===
                "Farmer Registration"
        );


    const advisories =
        records.filter(
            record =>
                record.type ===
                "Crop Advisory"
        );


    document.getElementById(
        "totalRecords"
    ).textContent =
        records.length;


    document.getElementById(
        "registeredFarmers"
    ).textContent =
        farmers.length;


    document.getElementById(
        "cropAdvisories"
    ).textContent =
        advisories.length;

}



/* START WEBSITE */


const savedLanguage =
    localStorage.getItem(
        "selectedLanguage"
    );


if (
    savedLanguage
) {

    languageSelect.value =
        savedLanguage;

}


translatePage();

updateStatistics();

displayHistory();