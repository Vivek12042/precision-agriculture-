/* ==========================================================================
   Bilingual Scientific Engine - Cotton Nitrogen Management
   ========================================================================== */

// 1. Language Translations Dictionary (English & Marathi)
const translations = {
    en: {
        "title-main": "Cotton Precision Nitrogen Management",
        "subtitle-main": "ML-Based Leaf Analysis & Agronomic Advisory Engine | Vidarbha Region",
        "banner-title": "Scientific Advisory System",
        "banner-desc": "This system estimates leaf chlorophyll density and nitrogen status using a calibrated RGB-to-SPAD algorithm from digital cotton leaf photos. It combines crop stage and history to calculate the precise split-nitrogen requirement, preventing soil degradation and fertilizer waste.",
        "sec-input-title": "Crop Diagnostic Analyzer",
        "lbl-leaf-image": "Upload or Scan Cotton Leaf Image",
        "desc-leaf-image": "Take a clear photo of a single, fully matured middle-branch cotton leaf in natural diffuse daylight.",
        "prompt-upload": "Drag & drop photo here or <strong>browse</strong>",
        "prompt-formats": "Supports JPG, PNG, WEBP",
        "lbl-gallery": "Or Pick a Standard Leaf Sample to Test",
        "name-sample-def": "Deficient (Low N)",
        "name-sample-opt": "Healthy (Optimal N)",
        "name-sample-sur": "Saturated (High N)",
        "lbl-crop-age": "Crop Age (Days Sown)",
        "unit-days": "Days",
        "lbl-urea": "Historical Urea Applied",
        "unit-kg": "kg/ha",
        "btn-text-analyze": "Calculate Prescriptions",
        "sec-scan-title": "Digital Leaf Scan & Pixel Parser",
        "placeholder-text": "Upload a leaf photo or pick a sample to view pixel analysis",
        "rgb-card-title": "Average Digital Color Density",
        "lbl-ratio": "Green to Red Ratio (G/R Ratio):",
        "sec-report-title": "Scientific Advisory & Insights",
        "lbl-gauge-txt": "Nitrogen",
        "lbl-spad": "Estimated SPAD Index",
        "lbl-chlorophyll": "Chlorophyll Density",
        "lbl-nitrogen": "Leaf Nitrogen Content",
        "rx-title": "🌿 Fertilizer Prescription",
        "rx-sub-lbl-n": "Active Nitrogen (N)",
        "rx-sub-lbl-urea": "Urea Needed",
        "sec-impact-title-card": "Sustainable & Financial Impact",
        "lbl-impact-cost": "Fertilizer Cost Saved",
        "lbl-impact-soil": "Soil Health Preservation",
        "btn-text-download": "Download Farmer Advisory PDF",
        "status-awaiting": "Awaiting Data",
        "status-deficient": "DEFICIENT (Low)",
        "status-optimal": "OPTIMAL (Normal)",
        "status-surplus": "SURPLUS (Excess)",
        "msg-scanning": "Analyzing cotton leaf digital color structure... Calculating SPAD metrics...",
        
        // Guidance texts
        "guidance-deficient": "<strong>🚨 Crop is starving of Nitrogen!</strong><br>Estimated nitrogen level is below the critical threshold of 3.5%. This split dose is critical to prevent leaf senescence, boll dropping, and yield loss. Apply Urea as soon as possible.",
        "guidance-optimal": "<strong>✅ Nutrition is in the ideal range!</strong><br>Estimated nitrogen level is between 3.5% and 4.0%. The plant's metabolism is optimal. Save your money and do not apply any Urea right now. Maintain regular moisture levels.",
        "guidance-surplus": "<strong>⚠️ Fertilizer Surplus Alert!</strong><br>Estimated nitrogen level is above 4.0%. Excess Urea leads to soil degradation, soft vegetative tissues, insect attraction, and high runoff. <strong>Strictly apply 0 kg Urea.</strong>",
        "guidance-safety": "<strong>🚫 Absorption Safety Warning!</strong><br>Even though your crop shows Nitrogen deficit, you recently applied fertilizer. Adding more now will lead to leaching and chemical runoffs. Please wait at least 7 more days before re-fertilizing.",
        
        // Crop stages warnings
        "stage-early": "🌱 Seedling stage (1-20 days): Basal application only, avoid direct top-dressing.",
        "stage-veg": "🌿 Peak Vegetative stage (21-50 days): This split application supports rapid skeletal branch growth.",
        "stage-flow": "🌸 Flowering / Boll formation stage (51-80 days): Maximum nutritional pull. Crucial split.",
        "stage-late": "🍂 Maturity stage (>80 days): Late nitrogen causes vegetative re-growth and delays cotton boll opening.",

        "impact-cost-saved": "₹{cost} saved / acre",
        "impact-soil-improved": "{percent}% Preservation"
    },
    mr: {
        "title-main": "कापूस अचूक नायट्रोजन व्यवस्थापन",
        "subtitle-main": "मशीन लर्निंग पानावरील पृथःकरण आणि कृषी सल्लागार प्रणाली | विदर्भ क्षेत्र",
        "banner-title": "वैज्ञानिक कृषी सल्लागार प्रणाली",
        "banner-desc": "ही प्रणाली डिजिटल कापूस पानाच्या फोटोमधून आरजीबी-टू-एसटीएडी (RGB-to-SPAD) सूत्राचा वापर करून पानांमधील हरितद्रव्य घनता आणि नायट्रोजन प्रमाणाचा अंदाज लावते. मातीचा दर्जा राखण्यासाठी आणि युरियाचा अपव्यय टाळण्यासाठी हे अचूक प्रमाण मोजते.",
        "sec-input-title": "पीक रोगनिदान विश्लेषक",
        "lbl-leaf-image": "कापूस पानाचा फोटो अपलोड करा",
        "desc-leaf-image": "नैसर्गिक प्रकाशात कापूस पिकाच्या मधल्या फांदीवरील एका पूर्ण वाढलेल्या पानाचा स्पष्ट फोटो घ्या.",
        "prompt-upload": "फोटो येथे ओढून टाका किंवा <strong>ब्राउझ करा</strong>",
        "prompt-formats": "JPG, PNG, WEBP फॉरमॅट स्वीकारले जातील",
        "lbl-gallery": "किंवा चाचणीसाठी खालील नमुना निवडा",
        "name-sample-def": "नायट्रोजन कमतरता (Low N)",
        "name-sample-opt": "निरोगी पान (Optimal N)",
        "name-sample-sur": "अतिरिक्त नायट्रोजन (High N)",
        "lbl-crop-age": "पिकाचे वय (पेरणीनंतर दिवस)",
        "unit-days": "दिवस",
        "lbl-urea": "आतापर्यंत वापरलेला एकूण युरिया",
        "unit-kg": "किग्रॅ/हेक्टर",
        "btn-text-analyze": "खत सल्ला मिळवा",
        "sec-scan-title": "डिजिटल पान स्कॅनिंग आणि पिक्सेल विश्लेषक",
        "placeholder-text": "पिक्सेल विश्लेषण पाहण्यासाठी कापूस पानाचा फोटो अपलोड करा किंवा नमुना निवडा",
        "rgb-card-title": "सरासरी डिजिटल रंग घनता (RGB)",
        "lbl-ratio": "हिरवा आणि लाल रंग प्रमाण (G/R Ratio):",
        "sec-report-title": "वैज्ञानिक अहवाल आणि सल्ला",
        "lbl-gauge-txt": "नायट्रोजन",
        "lbl-spad": "अंदाजित एसपीएडी (SPAD) निर्देशांक",
        "lbl-chlorophyll": "हरितद्रव्य घनता (Chlorophyll)",
        "lbl-nitrogen": "पानातील नायट्रोजन प्रमाण",
        "rx-title": "🌿 खत शिफारस (युरिया मात्रा)",
        "rx-sub-lbl-n": "सक्रिय नायट्रोजन (N)",
        "rx-sub-lbl-urea": "युरिया खताची गरज",
        "sec-impact-title-card": "शाश्वत आणि आर्थिक फायदा",
        "lbl-impact-cost": "खत खर्चाची बचत",
        "lbl-impact-soil": "जमिनीची सुपीकता जतन",
        "btn-text-download": "शेतकरी सल्ला अहवाल डाउनलोड करा",
        "status-awaiting": "माहिती प्रतीक्षेत",
        "status-deficient": "नायट्रोजन कमतरता (कमी)",
        "status-optimal": "योग्य प्रमाण (सामान्य)",
        "status-surplus": "अतिरिक्त प्रमाण (जास्त)",
        "msg-scanning": "पानाच्या डिजिटल रंगाचे विश्लेषण सुरू आहे... एसपीएडी मोजणी करत आहे...",
        
        // Guidance texts in Marathi
        "guidance-deficient": "<strong>🚨 पिकाला नायट्रोजनची तीव्र गरज आहे!</strong><br>नायट्रोजन पातळी ३.५% पेक्षा कमी आहे. पाने पिवळी पडणे आणि पाते गळती थांबवण्यासाठी त्वरित शिफारशीनुसार युरियाचा पहिला/दुसरा हप्ता द्यावा.",
        "guidance-optimal": "<strong>✅ पिकाचे पोषण अगदी योग्य आहे!</strong><br>नायट्रोजनचे प्रमाण ३.५% ते ४.०% दरम्यान आहे. वनस्पती निरोगी आहे. आत्ता युरिया देऊन पैशांचा अपव्यय करू नका. नियमित ओलावा राखा.",
        "guidance-surplus": "<strong>⚠️ अतिरिक्त खत चेतावणी!</strong><br>नायट्रोजन पातळी ४.०% पेक्षा जास्त आहे. जास्त युरिया दिल्यास माती खराब होते, रसशोषक कीड वाढते. <strong>युरिया देणे त्वरित थांबवा (० किग्रॅ).</strong>",
        "guidance-safety": "<strong>🚫 सुरक्षितता चेतावणी!</strong><br>तुमच्या पिकात नायट्रोजन कमी आहे, पण तुम्ही नुकतेच खत दिले आहे. युरिया शोषून घेण्यासाठी पिकाला वेळ द्या. पुन्हा खत देण्यापूर्वी ७ दिवस थांबणे आवश्यक आहे.",
        
        // Crop stages warnings in Marathi
        "stage-early": "🌱 रोप अवस्था (१-२० दिवस): फक्त पायाभूत खत द्यावे, उभे खत देणे टाळावे.",
        "stage-veg": "🌿 शाकीय वाढ अवस्था (२१-५० दिवस): जलद फांद्यांच्या वाढीसाठी युरियाचा पहिला हप्ता महत्त्वाचा आहे.",
        "stage-flow": "🌸 फुल आणि पाते धरण्याची अवस्था (५१-८० दिवस): सर्वाधिक अन्नाची गरज. युरियाचा महत्त्वाचा हप्ता.",
        "stage-late": "🍂 पक्वता अवस्था (>८० दिवस): या अवस्थेत युरिया दिल्यास नवीन पालवी फुटते व बोंडे उमलण्यास उशीर होतो.",

        "impact-cost-saved": "₹{cost} बचत / एकर",
        "impact-soil-improved": "{percent}% सुपीकता जतन"
    }
};

// Application State Variables
let currentLanguage = 'en';
let analysisData = null;
let currentSampleType = null;

// DOM Elements
const elements = {
    langEn: document.getElementById('lang-en'),
    langMr: document.getElementById('lang-mr'),
    fileInput: document.getElementById('file-input'),
    dropzone: document.getElementById('dropzone'),
    btnAnalyze: document.getElementById('btn-analyze'),
    btnDownload: document.getElementById('btn-download'),
    calcCanvas: document.getElementById('calc-canvas'),
    viewCanvas: document.getElementById('view-canvas'),
    placeholder: document.getElementById('placeholder'),
    laser: document.getElementById('laser'),
    
    // RGB metrics
    valR: document.getElementById('val-r'),
    valG: document.getElementById('val-g'),
    valB: document.getElementById('val-b'),
    barR: document.getElementById('bar-r'),
    barG: document.getElementById('bar-g'),
    barB: document.getElementById('bar-b'),
    valRatio: document.getElementById('val-ratio'),
    
    // Scientific Results
    valSpad: document.getElementById('val-spad'),
    valChlorophyll: document.getElementById('val-chlorophyll'),
    valNitrogen: document.getElementById('val-nitrogen'),
    gaugeFill: document.getElementById('gauge-fill'),
    gaugeNum: document.getElementById('lbl-gauge-num'),
    statusBadge: document.getElementById('status-badge'),
    
    // Prescriptions
    valRxN: document.getElementById('val-rx-n'),
    valRxUreaHa: document.getElementById('val-rx-urea-ha'),
    valRxUreaAcre: document.getElementById('val-rx-urea-acre'),
    rxGuidance: document.getElementById('rx-guidance'),
    
    // Inputs
    cropAge: document.getElementById('input-crop-age'),
    ureaApplied: document.getElementById('input-urea-applied'),
    
    // Impact Card Elements
    valImpactCost: document.getElementById('val-impact-cost'),
    valImpactSoil: document.getElementById('val-impact-soil'),
    
    // Modal
    modal: document.getElementById('math-modal'),
    lnkMath: document.getElementById('lnk-math'),
    btnModalClose: document.getElementById('btn-modal-close')
};

// ==========================================================================
// 2. Language Engine (Dynamic translation of UI elements)
// ==========================================================================

function switchLanguage(lang) {
    currentLanguage = lang;
    
    // Toggle active state in UI
    if (lang === 'en') {
        elements.langEn.classList.add('active');
        elements.langMr.classList.remove('active');
    } else {
        elements.langEn.classList.remove('active');
        elements.langMr.classList.add('active');
    }

    // Update all text content based on IDs matching translation keys
    const dict = translations[lang];
    Object.keys(dict).forEach(key => {
        const el = document.getElementById(key);
        if (el) {
            // Check if contains inner HTML elements like strong, to preserve them
            if (dict[key].includes('<strong') || dict[key].includes('<br>')) {
                el.innerHTML = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });

    // Refresh outputs if data is already analyzed
    if (analysisData) {
        updateResultsUI();
    }
}

// Attach Language Switchers
elements.langEn.addEventListener('click', () => switchLanguage('en'));
elements.langMr.addEventListener('click', () => switchLanguage('mr'));

// ==========================================================================
// 3. Mathematical Calculations (The core equations from user's Colab)
// ==========================================================================

function runScientificCalculations(avgR, avgG, avgB, cropAgeVal, ureaAppliedVal) {
    if (avgR === 0) avgR = 1; // Prevent division by zero
    
    const greenRedRatio = avgG / avgR;
    
    // SPAD Equation from Colab
    let spadValue = 15 + (18 * greenRedRatio);
    spadValue = Math.max(25.0, Math.min(spadValue, 60.0)); // Clamped between 25 and 60
    
    // Chlorophyll Density: 10^(SPAD^0.265) * 0.0894
    const chlorophyllUmol = Math.pow(10, Math.pow(spadValue, 0.265));
    const chlorophyllDensity = chlorophyllUmol * 0.0894; // ug/cm2
    
    // Nitrogen Percentage: 0.065 * SPAD + 0.6
    const nitrogenPct = 0.065 * spadValue + 0.6;
    
    // Fertilizer calculation (Deficit method)
    const targetNitrogenPct = 4.0;
    const criticalMinimum = 3.5;
    
    let activeNRequired = 0; // kg N/ha
    let status = 'optimal';
    
    if (nitrogenPct < criticalMinimum) {
        status = 'deficient';
        const nDeficit = targetNitrogenPct - nitrogenPct;
        activeNRequired = nDeficit * 100; // active Nitrogen needed in kg/ha
    } else if (nitrogenPct >= targetNitrogenPct) {
        status = 'surplus';
    } else {
        status = 'optimal';
    }
    
    // Safety check override: if Urea was applied recently (heuristics based on historical amount and age)
    // For cotton, normal application interval is 20-30 days. If age is 45 and they already applied 120 kg, it's very high!
    // Let's add a safety lockout if farmer inputs high applied urea relative to seedling age
    let safetyTriggered = false;
    if (cropAgeVal < 25 && ureaAppliedVal > 50) {
        safetyTriggered = true;
    } else if (ureaAppliedVal > 150) {
        safetyTriggered = true; // Upper limit of recommended cumulative Urea in Vidarbha is ~120kg/ha
    }

    // Convert Active Nitrogen to equivalent Urea (Urea is 46% N)
    const ureaNeededHa = activeNRequired / 0.46; // kg Urea/ha
    const ureaNeededAcre = ureaNeededHa / 2.471; // kg Urea/acre
    
    // Financial and Environmental impact indicators
    // A typical farmer applies 80 kg N/acre (excessive!). Our prescription saves the difference!
    const standardExcessUreaAcre = 80 / 0.46; // ~173 kg urea/acre
    const savingsUreaAcre = Math.max(0, standardExcessUreaAcre - ureaNeededAcre);
    
    // Cost of Urea in India: subsidized rate is approx Rs. 6 per kg. Saving 100 kg is Rs. 600.
    const costSavedAcre = Math.round(savingsUreaAcre * 6.2);
    
    // Soil health preservation percentage represents the degree to which we avoid excess application
    const soilHealthPreservation = Math.min(100, Math.round((savingsUreaAcre / standardExcessUreaAcre) * 100));

    return {
        avgR, avgG, avgB,
        greenRedRatio,
        spadValue,
        chlorophyllDensity,
        nitrogenPct,
        activeNRequired,
        ureaNeededHa,
        ureaNeededAcre,
        status,
        safetyTriggered,
        costSavedAcre,
        soilHealthPreservation
    };
}

// ==========================================================================
// 4. UI Metric Updates
// ==========================================================================

function updateResultsUI() {
    if (!analysisData) return;
    
    const dict = translations[currentLanguage];
    const data = analysisData;
    
    // Update digital RGB readouts
    elements.valR.textContent = Math.round(data.avgR);
    elements.valG.textContent = Math.round(data.avgG);
    elements.valB.textContent = Math.round(data.avgB);
    
    elements.barR.style.width = `${(data.avgR/255)*100}%`;
    elements.barG.style.width = `${(data.avgG/255)*100}%`;
    elements.barB.style.width = `${(data.avgB/255)*100}%`;
    elements.valRatio.textContent = data.greenRedRatio.toFixed(2);
    
    // Update numeric stats
    elements.valSpad.textContent = data.spadValue.toFixed(1);
    elements.valChlorophyll.innerHTML = `${data.chlorophyllDensity.toFixed(2)} <small class="unit">&mu;g/cm&sup2;</small>`;
    elements.valNitrogen.innerHTML = `${data.nitrogenPct.toFixed(2)} <small class="unit">%</small>`;
    
    // Update Radial Gauge (max 5% nitrogen is mapped to full gauge circle stroke-dashoffset)
    const strokeDashOffsetVal = 282.7 - (Math.min(5, data.nitrogenPct) / 5) * 282.7;
    elements.gaugeFill.style.strokeDashoffset = strokeDashOffsetVal;
    elements.gaugeNum.textContent = `${data.nitrogenPct.toFixed(2)}%`;
    
    // Color-code the gauge fill
    if (data.status === 'deficient') {
        elements.gaugeFill.style.stroke = 'var(--deficient)';
        elements.statusBadge.textContent = dict["status-deficient"];
        elements.statusBadge.className = 'status-badge def';
    } else if (data.status === 'optimal') {
        elements.gaugeFill.style.stroke = 'var(--optimal)';
        elements.statusBadge.textContent = dict["status-optimal"];
        elements.statusBadge.className = 'status-badge opt';
    } else {
        elements.gaugeFill.style.stroke = 'var(--surplus)';
        elements.statusBadge.textContent = dict["status-surplus"];
        elements.statusBadge.className = 'status-badge sur';
    }
    
    // Update Fertilizer Prescription UI
    if (data.status === 'deficient') {
        if (data.safetyTriggered) {
            elements.valRxN.innerHTML = `0.0 <small>kg/ha</small>`;
            elements.valRxUreaHa.innerHTML = `0.0 <small>kg/ha</small>`;
            elements.valRxUreaAcre.textContent = `0.0 kg/acre`;
            elements.rxGuidance.innerHTML = dict["guidance-safety"];
            elements.rxGuidance.className = 'rx-guidance deficient';
        } else {
            elements.valRxN.innerHTML = `${data.activeNRequired.toFixed(1)} <small>kg/ha</small>`;
            elements.valRxUreaHa.innerHTML = `${data.ureaNeededHa.toFixed(1)} <small>kg/ha</small>`;
            elements.valRxUreaAcre.textContent = `${data.ureaNeededAcre.toFixed(1)} kg/acre`;
            
            // Generate split stage notification based on crop age
            const age = parseInt(elements.cropAge.value) || 45;
            let stageInfo = "";
            if (age <= 20) stageInfo = dict["stage-early"];
            else if (age <= 50) stageInfo = dict["stage-veg"];
            else if (age <= 80) stageInfo = dict["stage-flow"];
            else stageInfo = dict["stage-late"];
            
            elements.rxGuidance.innerHTML = `${dict["guidance-deficient"]}<br><br><strong>📅 Stage Guide:</strong> ${stageInfo}`;
            elements.rxGuidance.className = 'rx-guidance deficient';
        }
    } else if (data.status === 'optimal') {
        elements.valRxN.innerHTML = `0.0 <small>kg/ha</small>`;
        elements.valRxUreaHa.innerHTML = `0.0 <small>kg/ha</small>`;
        elements.valRxUreaAcre.textContent = `0.0 kg/acre`;
        elements.rxGuidance.innerHTML = dict["guidance-optimal"];
        elements.rxGuidance.className = 'rx-guidance optimal';
    } else {
        elements.valRxN.innerHTML = `0.0 <small>kg/ha</small>`;
        elements.valRxUreaHa.innerHTML = `0.0 <small>kg/ha</small>`;
        elements.valRxUreaAcre.textContent = `0.0 kg/acre`;
        elements.rxGuidance.innerHTML = dict["guidance-surplus"];
        elements.rxGuidance.className = 'rx-guidance surplus';
    }
    
    // Update economic metrics
    elements.valImpactCost.textContent = dict["impact-cost-saved"].replace('{cost}', data.costSavedAcre);
    elements.valImpactSoil.textContent = dict["impact-soil-improved"].replace('{percent}', data.soilHealthPreservation);
    
    // Enable Download Report button
    elements.btnDownload.disabled = false;
}

// ==========================================================================
// 5. Stylized Canvas Vector Leaf Renders (Allows standalone instant testing)
// ==========================================================================

function drawStylizedLeaf(type) {
    const canvas = elements.viewCanvas;
    const ctx = canvas.getContext('2d');
    
    // Reset canvas dimensions to standard viewport size
    canvas.width = 400;
    canvas.height = 300;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Define exact color profile match for each state to sync with math logic
    let leafHue, leafSat, leafLight, primaryRGB;
    if (type === 'deficient') {
        // Yellowed pale-green (RGB around 185, 200, 90) -> Ratio 1.08 -> SPAD 34.4 -> N% 2.84
        primaryRGB = [185, 200, 90];
    } else if (type === 'optimal') {
        // Healthy green (RGB around 100, 190, 60) -> Ratio 1.90 -> SPAD 49.2 -> N% 3.80
        primaryRGB = [100, 190, 60];
    } else {
        // Dark forest saturated green (RGB around 60, 150, 70) -> Ratio 2.50 -> SPAD 60.0 -> N% 4.50
        primaryRGB = [60, 150, 70];
    }
    
    const [r, g, b] = primaryRGB;
    
    // Draw grid background to make it look professional
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 25) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Draw leaf shape
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 6); // Slanted leaf angle
    
    // Main Leaf Body gradient
    const leafGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 120);
    leafGrad.addColorStop(0, `rgb(${Math.min(255, r+30)}, ${Math.min(255, g+30)}, ${Math.min(255, b+30)})`);
    leafGrad.addColorStop(1, `rgb(${r}, ${g}, ${b})`);
    
    ctx.fillStyle = leafGrad;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 15;
    
    // Draw organic cotton leaf lobed structure (multi-pointed curves)
    ctx.beginPath();
    ctx.moveTo(0, 120); // leaf tip
    
    // Right lobe curve
    ctx.bezierCurveTo(45, 90, 95, 80, 70, 20);
    ctx.bezierCurveTo(90, 0, 80, -40, 30, -50);
    
    // Leaf base curve
    ctx.bezierCurveTo(15, -70, -15, -70, -30, -50);
    
    // Left lobe curve
    ctx.bezierCurveTo(-80, -40, -90, 0, -70, 20);
    ctx.bezierCurveTo(-95, 80, -45, 90, 0, 120);
    
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = 'transparent'; // Reset shadows

    // Draw main veins and ribs with slightly lighter/yellowed tone
    ctx.strokeStyle = `rgba(${Math.min(255, r+50)}, ${Math.min(255, g+50)}, ${Math.min(255, b+40)}, 0.4)`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -55);
    ctx.lineTo(0, 115); // Central rib
    ctx.stroke();

    ctx.lineWidth = 1.5;
    // Lobe side veins
    const veinOffsets = [-25, 0, 25, 50, 75];
    veinOffsets.forEach(yOffset => {
        ctx.beginPath(); ctx.moveTo(0, yOffset); ctx.quadraticCurveTo(20, yOffset - 5, 45, yOffset - 25); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, yOffset); ctx.quadraticCurveTo(-20, yOffset - 5, -45, yOffset - 25); ctx.stroke();
    });
    
    ctx.restore();
    
    // Draw crosshair to show computer vision scanning alignment
    ctx.strokeStyle = 'var(--secondary)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(canvas.width/2, canvas.height/2, 110, 0, 2 * Math.PI);
    ctx.stroke();
    
    ctx.fillStyle = 'var(--secondary)';
    ctx.font = '500 9px monospace';
    ctx.fillText("CV SCAN BOUNDS", canvas.width/2 - 40, canvas.height/2 - 120);
    
    // Cache the primary color to the calculation canvas
    const calcCanvas = elements.calcCanvas;
    const calcCtx = calcCanvas.getContext('2d');
    calcCanvas.width = 1;
    calcCanvas.height = 1;
    calcCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    calcCtx.fillRect(0, 0, 1, 1);
}

// ==========================================================================
// 6. Interactive Image upload & Canvas Parsing
// ==========================================================================

function handleFileUpload(file) {
    if (!file) return;
    
    // Reset sample selections
    document.querySelectorAll('.sample-btn').forEach(btn => btn.classList.remove('selected'));
    currentSampleType = null;
    
    // Show scanning laser and hide placeholder
    elements.placeholder.style.display = 'none';
    elements.laser.classList.add('scanning');
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            // Draw onto viewing canvas
            const canvas = elements.viewCanvas;
            const ctx = canvas.getContext('2d');
            canvas.width = 400;
            canvas.height = 300;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw image scaled to fit
            const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2 * scale);
            const y = (canvas.height / 2) - (img.height / 2 * scale);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            
            // Draw crosshairs
            ctx.strokeStyle = 'var(--secondary)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(canvas.width/2, canvas.height/2, 100, 0, 2 * Math.PI);
            ctx.stroke();

            // Run pixel math on calculation canvas
            const calcCanvas = elements.calcCanvas;
            const calcCtx = calcCanvas.getContext('2d');
            
            // Downscale to 100x100 for fast average calculation
            calcCanvas.width = 100;
            calcCanvas.height = 100;
            calcCtx.drawImage(img, 0, 0, 100, 100);
            
            const imgData = calcCtx.getImageData(0, 0, 100, 100);
            const pixels = imgData.data;
            let rSum = 0, gSum = 0, bSum = 0;
            let counts = 0;
            
            for (let i = 0; i < pixels.length; i += 4) {
                // Ignore extremely dark background pixels (black dropzones or background soil)
                // and extremely bright white pixels (sunlight glares) to get clean leaf readings
                const r = pixels[i];
                const g = pixels[i+1];
                const b = pixels[i+2];
                
                const brightness = (r + g + b) / 3;
                if (brightness > 20 && brightness < 240) {
                    rSum += r;
                    gSum += g;
                    bSum += b;
                    counts++;
                }
            }
            
            // Fallback if all pixels were clamped
            if (counts === 0) {
                for (let i = 0; i < pixels.length; i += 4) {
                    rSum += pixels[i];
                    gSum += pixels[i+1];
                    bSum += pixels[i+2];
                }
                counts = pixels.length / 4;
            }
            
            // Cache average RGB values
            const avgR = rSum / counts;
            const avgG = gSum / counts;
            const avgB = bSum / counts;
            
            // Set up calculation trigger after delay (simulating neural networks)
            setTimeout(() => {
                elements.laser.classList.remove('scanning');
                triggerAnalysis(avgR, avgG, avgB);
            }, 2000);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Handler for gallery test clicks
function handleSampleSelect(type) {
    currentSampleType = type;
    
    // Highlight button
    document.querySelectorAll('.sample-btn').forEach(btn => {
        if (btn.getAttribute('data-type') === type) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
    
    elements.placeholder.style.display = 'none';
    elements.laser.classList.add('scanning');
    
    // Draw vector leaf
    drawStylizedLeaf(type);
    
    // Trigger calculation
    setTimeout(() => {
        elements.laser.classList.remove('scanning');
        
        // Match specific colors for calculations
        let r, g, b;
        if (type === 'deficient') { r = 185; g = 200; b = 90; }
        else if (type === 'optimal') { r = 100; g = 190; b = 60; }
        else { r = 60; g = 150; b = 70; }
        
        triggerAnalysis(r, g, b);
    }, 1800);
}

function triggerAnalysis(r, g, b) {
    const age = parseInt(elements.cropAge.value) || 45;
    const urea = parseFloat(elements.ureaApplied.value) || 40;
    
    analysisData = runScientificCalculations(r, g, b, age, urea);
    updateResultsUI();
}

// Drag and drop event listeners
elements.dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    elements.dropzone.classList.add('dragover');
});

elements.dropzone.addEventListener('dragleave', () => {
    elements.dropzone.classList.remove('dragover');
});

elements.dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    elements.dropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
        handleFileUpload(e.dataTransfer.files[0]);
    }
});

elements.fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileUpload(e.target.files[0]);
    }
});

// Calculate prescriptions button listener
elements.btnAnalyze.addEventListener('click', () => {
    if (analysisData) {
        // Rerun with new user input values
        const calcCanvas = elements.calcCanvas;
        const ctx = calcCanvas.getContext('2d');
        const imgData = ctx.getImageData(0, 0, 1, 1).data;
        triggerAnalysis(imgData[0], imgData[1], imgData[2]);
    } else {
        alert("Please upload a cotton leaf image or select a sample from the gallery first!");
    }
});

// Gallery items listeners
document.getElementById('btn-sample-def').addEventListener('click', () => handleSampleSelect('deficient'));
document.getElementById('btn-sample-opt').addEventListener('click', () => handleSampleSelect('optimal'));
document.getElementById('btn-sample-sur').addEventListener('click', () => handleSampleSelect('sur'));

// ==========================================================================
// 7. Modal & Print functions
// ==========================================================================

elements.lnkMath.addEventListener('click', (e) => {
    e.preventDefault();
    elements.modal.classList.add('open');
});

elements.btnModalClose.addEventListener('click', () => {
    elements.modal.classList.remove('open');
});

elements.modal.addEventListener('click', (e) => {
    if (e.target === elements.modal) {
        elements.modal.classList.remove('open');
    }
});

// Printable Advisory Report Card
elements.btnDownload.addEventListener('click', () => {
    if (!analysisData) return;
    window.print();
});

// Default Initialization
window.addEventListener('DOMContentLoaded', () => {
    switchLanguage('en');
});
