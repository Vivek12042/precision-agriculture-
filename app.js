/* ==========================================================================
   Bilingual Scientific Engine - Cotton Nitrogen Management
   ========================================================================== */

// 1. Language Translations Dictionary (English & Marathi)
const translations = {
    en: {
        "title-main": "Cotton Leaf Nitrogen Analyzer",
        "subtitle-main": "Digital Chlorophyll SPAD Estimation & Nitrogen Fertilizer Prescription System",
        "sec-input-title": "1. Crop Input Parameters",
        "lbl-leaf-image": "Upload Cotton Leaf Image",
        "lbl-gallery": "Or Pick a Standard Leaf Sample to Test",
        "name-sample-def": "Deficient (Low N)",
        "name-sample-opt": "Healthy (Optimal N)",
        "name-sample-sur": "Saturated (High N)",
        "lbl-crop-age": "Crop Age (Days)",
        "lbl-urea": "Cumulative Urea Applied (kg/ha)",
        "btn-text-analyze": "Calculate Prescription",
        "sec-scan-title": "2. Image Scan & Color Analysis",
        "placeholder-text": "Please upload an image or select a test leaf above",
        "rgb-card-title": "Average Digital Color Density",
        "lbl-ratio": "Green to Red Ratio (G/R)",
        "sec-report-title": "3. Scientific Report & Prescription",
        "lbl-gauge-txt": "Health Status:",
        "lbl-spad": "Estimated SPAD Index",
        "lbl-chlorophyll": "Chlorophyll Density",
        "lbl-nitrogen": "Leaf Nitrogen Content",
        "rx-title": "🌿 Fertilizer Prescription",
        "rx-sub-lbl-n": "Active Nitrogen Required",
        "rx-sub-lbl-urea": "Urea Needed",
        "sec-impact-title-card": "Environmental & Financial Impact",
        "lbl-impact-cost": "Fertilizer Cost Saved",
        "lbl-impact-soil": "Soil Health Preservation",
        "btn-text-download": "Print Advisory Report",
        "status-awaiting": "Awaiting Data",
        "status-deficient": "DEFICIENT (Low N)",
        "status-optimal": "OPTIMAL (Normal N)",
        "status-surplus": "SURPLUS (Excess N)",
        
        // Guidance texts
        "guidance-deficient": "<strong>🚨 Crop has Nitrogen deficiency!</strong><br>Leaf nitrogen level is below 3.5%. Apply split-dose Nitrogen as calculated to prevent yield loss.",
        "guidance-optimal": "<strong>✅ Crop nutrition is in the ideal range!</strong><br>Nitrogen level is between 3.5% and 4.0%. Do not apply any Urea right now. Maintain optimal soil moisture.",
        "guidance-surplus": "<strong>⚠️ Fertilizer Surplus Alert!</strong><br>Nitrogen level is above 4.0%. Excess Urea wastes money and damages soil. Apply 0 kg Urea.",
        "guidance-safety": "<strong>🚫 Absorption Safety Lock!</strong><br>Although nitrogen is low, you recently applied fertilizer. Adding more now will lead to chemical leaching. Wait 7 more days before re-fertilizing.",
        
        "impact-cost-saved": "₹{cost} / acre",
        "impact-soil-improved": "{percent}% Preservation"
    },
    mr: {
        "title-main": "कापूस पान नायट्रोजन विश्लेषक",
        "subtitle-main": "डिजिटल हरितद्रव्य मापन आणि खत शिफारस प्रणाली",
        "sec-input-title": "१. पिकाची माहिती",
        "lbl-leaf-image": "कापूस पानाचा फोटो अपलोड करा",
        "lbl-gallery": "किंवा चाचणीसाठी खालील नमुना निवडा",
        "name-sample-def": "नायट्रोजन कमतरता (Low N)",
        "name-sample-opt": "निरोगी पान (Optimal N)",
        "name-sample-sur": "अतिरिक्त नायट्रोजन (High N)",
        "lbl-crop-age": "पिकाचे वय (दिवस)",
        "lbl-urea": "आतापर्यंत वापरलेला युरिया (किग्रॅ/हेक्टर)",
        "btn-text-analyze": "खत सल्ला मिळवा",
        "sec-scan-title": "२. रंग विश्लेषण आणि स्कॅनिंग",
        "placeholder-text": "पिक्सेल विश्लेषण पाहण्यासाठी कापूस पानाचा फोटो अपलोड करा किंवा नमुना निवडा",
        "rgb-card-title": "सरासरी डिजिटल रंग घनता (RGB)",
        "lbl-ratio": "हिरवा आणि लाल रंग प्रमाण (G/R)",
        "sec-report-title": "३. वैज्ञानिक अहवाल आणि खत शिफारस",
        "lbl-gauge-txt": "पिकाची स्थिती:",
        "lbl-spad": "अंदाजित एसपीएडी (SPAD) निर्देशांक",
        "lbl-chlorophyll": "हरितद्रव्य घनता (Chlorophyll)",
        "lbl-nitrogen": "पानातील नायट्रोजन प्रमाण",
        "rx-title": "🌿 खत शिफारस (युरिया मात्रा)",
        "rx-sub-lbl-n": "सक्रिय नायट्रोजनची गरज",
        "rx-sub-lbl-urea": "युरिया खताची गरज",
        "sec-impact-title-card": "शाश्वत आणि आर्थिक फायदा",
        "lbl-impact-cost": "खत खर्चाची बचत",
        "lbl-impact-soil": "जमिनीची सुपीकता जतन",
        "btn-text-download": "अहवाल प्रिंट करा",
        "status-awaiting": "माहिती प्रतीक्षेत",
        "status-deficient": "नायट्रोजन कमतरता (कमी)",
        "status-optimal": "योग्य प्रमाण (सामान्य)",
        "status-surplus": "अतिरिक्त प्रमाण (जास्त)",
        
        // Guidance texts in Marathi
        "guidance-deficient": "<strong>🚨 पिकात नायट्रोजनची कमतरता आहे!</strong><br>नायट्रोजन पातळी ३.५% पेक्षा कमी आहे. उत्पादनातील घट टाळण्यासाठी शिफारशीनुसार युरियाचा हप्ता द्यावा.",
        "guidance-optimal": "<strong>✅ पिकाचे पोषण अगदी योग्य आहे!</strong><br>नायट्रोजन ३.५% ते ४.०% दरम्यान आहे. आत्ता युरिया देऊ नका. मातीमध्ये ओलावा राखा.",
        "guidance-surplus": "<strong>⚠️ अतिरिक्त खत चेतावणी!</strong><br>नायट्रोजन पातळी ४.०% पेक्षा जास्त आहे. अतिरिक्त युरियामुळे माती खराब होते. युरिया देणे त्वरित थांबवा (० किग्रॅ).",
        "guidance-safety": "<strong>🚫 सुरक्षितता चेतावणी!</strong><br>नायट्रोजन कमी आहे, पण तुम्ही नुकतेच खत दिले आहे. खत शोषण्यासाठी पिकाला वेळ द्या. पुन्हा युरिया देण्यापूर्वी ७ दिवस थांबा.",
        
        "impact-cost-saved": "₹{cost} बचत / एकर",
        "impact-soil-improved": "{percent}% जतन"
    }
};

// State Variables
let currentLanguage = 'en';
let analysisData = null;

// DOM Elements
const elements = {
    langEn: document.getElementById('lang-en'),
    langMr: document.getElementById('lang-mr'),
    fileInput: document.getElementById('file-input'),
    btnAnalyze: document.getElementById('btn-analyze'),
    btnDownload: document.getElementById('btn-download'),
    calcCanvas: document.getElementById('calc-canvas'),
    viewCanvas: document.getElementById('view-canvas'),
    placeholder: document.getElementById('placeholder'),
    
    // RGB outputs
    valR: document.getElementById('val-r'),
    valG: document.getElementById('val-g'),
    valB: document.getElementById('val-b'),
    valRatio: document.getElementById('val-ratio'),
    
    // Scientific Results
    valSpad: document.getElementById('val-spad'),
    valChlorophyll: document.getElementById('val-chlorophyll'),
    valNitrogen: document.getElementById('val-nitrogen'),
    statusBadge: document.getElementById('status-badge'),
    
    // Prescriptions
    valRxN: document.getElementById('val-rx-n'),
    valRxUreaHa: document.getElementById('val-rx-urea-ha'),
    valRxUreaAcre: document.getElementById('val-rx-urea-acre'),
    rxGuidance: document.getElementById('rx-guidance'),
    
    // Inputs
    cropAge: document.getElementById('input-crop-age'),
    ureaApplied: document.getElementById('input-urea-applied'),
    
    // Environmental
    valImpactCost: document.getElementById('val-impact-cost'),
    valImpactSoil: document.getElementById('val-impact-soil')
};

// ==========================================================================
// Language Switcher
// ==========================================================================
function switchLanguage(lang) {
    currentLanguage = lang;
    
    if (lang === 'en') {
        elements.langEn.classList.add('active');
        elements.langMr.classList.remove('active');
    } else {
        elements.langEn.classList.remove('active');
        elements.langMr.classList.add('active');
    }

    const dict = translations[lang];
    Object.keys(dict).forEach(key => {
        const el = document.getElementById(key);
        if (el) {
            if (dict[key].includes('<strong') || dict[key].includes('<br>')) {
                el.innerHTML = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });

    if (analysisData) {
        updateResultsUI();
    }
}

elements.langEn.addEventListener('click', () => switchLanguage('en'));
elements.langMr.addEventListener('click', () => switchLanguage('mr'));

// ==========================================================================
// Colab-Based Scientific Calculations
// ==========================================================================
function runScientificCalculations(avgR, avgG, avgB, cropAgeVal, ureaAppliedVal) {
    if (avgR === 0) avgR = 1; 
    
    const greenRedRatio = avgG / avgR;
    
    // Colab SPAD Equation
    let spadValue = 15 + (18 * greenRedRatio);
    spadValue = Math.max(25.0, Math.min(spadValue, 60.0)); 
    
    // Logarithmic Chlorophyll Equation
    const chlorophyllUmol = Math.pow(10, Math.pow(spadValue, 0.265));
    const chlorophyllDensity = chlorophyllUmol * 0.0894; 
    
    // Leaf Nitrogen Percentage Equation
    const nitrogenPct = 0.065 * spadValue + 0.6;
    
    // Agronomic Rules
    const targetNitrogenPct = 4.0;
    const criticalMinimum = 3.5;
    
    let activeNRequired = 0; 
    let status = 'optimal';
    
    if (nitrogenPct < criticalMinimum) {
        status = 'deficient';
        const nDeficit = targetNitrogenPct - nitrogenPct;
        activeNRequired = nDeficit * 100; // active N required (kg/ha)
    } else if (nitrogenPct >= targetNitrogenPct) {
        status = 'surplus';
    } else {
        status = 'optimal';
    }
    
    // Safety check override
    let safetyTriggered = false;
    if (ureaAppliedVal > 150) {
        safetyTriggered = true; 
    }

    // Convert Active N to equivalent Urea (Urea contains 46% active Nitrogen)
    const ureaNeededHa = activeNRequired / 0.46; 
    const ureaNeededAcre = ureaNeededHa / 2.471; 
    
    // Financial Cost & Soil Health Improvements
    const standardExcessUreaAcre = 173; 
    const savingsUreaAcre = Math.max(0, standardExcessUreaAcre - ureaNeededAcre);
    const costSavedAcre = Math.round(savingsUreaAcre * 6.2);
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
// Update UI Result Fields
// ==========================================================================
function updateResultsUI() {
    if (!analysisData) return;
    
    const dict = translations[currentLanguage];
    const data = analysisData;
    
    // RGB metrics
    elements.valR.textContent = Math.round(data.avgR);
    elements.valG.textContent = Math.round(data.avgG);
    elements.valB.textContent = Math.round(data.avgB);
    elements.valRatio.textContent = data.greenRedRatio.toFixed(2);
    
    // Numeric stats
    elements.valSpad.textContent = data.spadValue.toFixed(1);
    elements.valChlorophyll.textContent = `${data.chlorophyllDensity.toFixed(2)} ug/cm²`;
    elements.valNitrogen.textContent = `${data.nitrogenPct.toFixed(2)}%`;
    
    // Health status badge colors
    elements.statusBadge.className = 'status-text';
    if (data.status === 'deficient') {
        elements.statusBadge.textContent = dict["status-deficient"];
        elements.statusBadge.classList.add('deficient');
    } else if (data.status === 'optimal') {
        elements.statusBadge.textContent = dict["status-optimal"];
        elements.statusBadge.classList.add('optimal');
    } else {
        elements.statusBadge.textContent = dict["status-surplus"];
        elements.statusBadge.classList.add('surplus');
    }
    
    // Prescription Box values
    if (data.status === 'deficient') {
        if (data.safetyTriggered) {
            elements.valRxN.textContent = `0.0 kg/ha`;
            elements.valRxUreaHa.textContent = `0.0 kg/ha`;
            elements.valRxUreaAcre.textContent = `0.0 kg/acre`;
            elements.rxGuidance.innerHTML = dict["guidance-safety"];
        } else {
            elements.valRxN.textContent = `${data.activeNRequired.toFixed(1)} kg/ha`;
            elements.valRxUreaHa.textContent = `${data.ureaNeededHa.toFixed(1)} kg/ha`;
            elements.valRxUreaAcre.textContent = `${data.ureaNeededAcre.toFixed(1)} kg/acre`;
            elements.rxGuidance.innerHTML = dict["guidance-deficient"];
        }
    } else if (data.status === 'optimal') {
        elements.valRxN.textContent = `0.0 kg/ha`;
        elements.valRxUreaHa.textContent = `0.0 kg/ha`;
        elements.valRxUreaAcre.textContent = `0.0 kg/acre`;
        elements.rxGuidance.innerHTML = dict["guidance-optimal"];
    } else {
        elements.valRxN.textContent = `0.0 kg/ha`;
        elements.valRxUreaHa.textContent = `0.0 kg/ha`;
        elements.valRxUreaAcre.textContent = `0.0 kg/acre`;
        elements.rxGuidance.innerHTML = dict["guidance-surplus"];
    }
    
    // Cost savings
    elements.valImpactCost.textContent = dict["impact-cost-saved"].replace('{cost}', data.costSavedAcre);
    elements.valImpactSoil.textContent = dict["impact-soil-improved"].replace('{percent}', data.soilHealthPreservation);
    
    elements.btnDownload.disabled = false;
}

// ==========================================================================
// Draw Vector Leaf for Test Click
// ==========================================================================
function drawStylizedLeaf(type) {
    const canvas = elements.viewCanvas;
    const ctx = canvas.getContext('2d');
    
    canvas.width = 300;
    canvas.height = 225;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let r, g, b;
    if (type === 'deficient') { r = 185; g = 200; b = 90; }
    else if (type === 'optimal') { r = 100; g = 190; b = 60; }
    else { r = 60; g = 150; b = 70; }
    
    // Draw leaf shape
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    
    ctx.beginPath();
    ctx.moveTo(0, 80);
    ctx.bezierCurveTo(30, 60, 60, 50, 45, 10);
    ctx.bezierCurveTo(60, 0, 50, -25, 20, -35);
    ctx.bezierCurveTo(10, -45, -10, -45, -20, -35);
    ctx.bezierCurveTo(-50, -25, -60, 0, -45, 10);
    ctx.bezierCurveTo(-60, 50, -30, 60, 0, 80);
    ctx.closePath();
    ctx.fill();

    // Rib line
    ctx.strokeStyle = `rgba(${Math.min(255, r+30)}, ${Math.min(255, g+30)}, ${Math.min(255, b+20)}, 0.5)`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -35);
    ctx.lineTo(0, 75);
    ctx.stroke();
    
    ctx.restore();
    
    // Render average values on the calculation canvas
    const calcCanvas = elements.calcCanvas;
    const calcCtx = calcCanvas.getContext('2d');
    calcCanvas.width = 1;
    calcCanvas.height = 1;
    calcCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    calcCtx.fillRect(0, 0, 1, 1);
}

// ==========================================================================
// Handle Uploads & Image Conversions
// ==========================================================================
function handleFileUpload(file) {
    if (!file) return;
    
    // Clear test highlights
    document.querySelectorAll('.btn-sample').forEach(btn => btn.classList.remove('selected'));
    elements.placeholder.style.display = 'none';
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = elements.viewCanvas;
            const ctx = canvas.getContext('2d');
            canvas.width = 300;
            canvas.height = 225;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2 * scale);
            const y = (canvas.height / 2) - (img.height / 2 * scale);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            
            const calcCanvas = elements.calcCanvas;
            const calcCtx = calcCanvas.getContext('2d');
            calcCanvas.width = 50;
            calcCanvas.height = 50;
            calcCtx.drawImage(img, 0, 0, 50, 50);
            
            const imgData = calcCtx.getImageData(0, 0, 50, 50);
            const pixels = imgData.data;
            let rSum = 0, gSum = 0, bSum = 0;
            let count = 0;
            
            for (let i = 0; i < pixels.length; i += 4) {
                const r = pixels[i];
                const g = pixels[i+1];
                const b = pixels[i+2];
                
                // Exclude dark background pixels and glares
                const brightness = (r + g + b) / 3;
                if (brightness > 25 && brightness < 235) {
                    rSum += r;
                    gSum += g;
                    bSum += b;
                    count++;
                }
            }
            
            if (count === 0) {
                count = pixels.length / 4;
                for (let i = 0; i < pixels.length; i += 4) {
                    rSum += pixels[i];
                    gSum += pixels[i+1];
                    bSum += pixels[i+2];
                }
            }
            
            const avgR = rSum / count;
            const avgG = gSum / count;
            const avgB = bSum / count;
            
            // Set pixel values directly on calculator canvas for recalculation
            calcCanvas.width = 1;
            calcCanvas.height = 1;
            calcCtx.fillStyle = `rgb(${avgR}, ${avgG}, ${avgB})`;
            calcCtx.fillRect(0, 0, 1, 1);
            
            triggerAnalysis(avgR, avgG, avgB);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function handleSampleSelect(type) {
    document.querySelectorAll('.btn-sample').forEach(btn => {
        if (btn.getAttribute('data-type') === type) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
    
    elements.placeholder.style.display = 'none';
    drawStylizedLeaf(type);
    
    let r, g, b;
    if (type === 'deficient') { r = 185; g = 200; b = 90; }
    else if (type === 'optimal') { r = 100; g = 190; b = 60; }
    else { r = 60; g = 150; b = 70; }
    
    triggerAnalysis(r, g, b);
}

function triggerAnalysis(r, g, b) {
    const age = parseInt(elements.cropAge.value) || 45;
    const urea = parseFloat(elements.ureaApplied.value) || 40;
    
    analysisData = runScientificCalculations(r, g, b, age, urea);
    updateResultsUI();
}

// Event Listeners
elements.fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileUpload(e.target.files[0]);
    }
});

elements.btnAnalyze.addEventListener('click', () => {
    const calcCanvas = elements.calcCanvas;
    const ctx = calcCanvas.getContext('2d');
    try {
        const imgData = ctx.getImageData(0, 0, 1, 1).data;
        triggerAnalysis(imgData[0], imgData[1], imgData[2]);
    } catch(e) {
        alert("Please upload a leaf image or select a sample leaf first!");
    }
});

document.getElementById('btn-sample-def').addEventListener('click', () => handleSampleSelect('deficient'));
document.getElementById('btn-sample-opt').addEventListener('click', () => handleSampleSelect('optimal'));
document.getElementById('btn-sample-sur').addEventListener('click', () => handleSampleSelect('sur'));

elements.btnDownload.addEventListener('click', () => {
    if (analysisData) {
        window.print();
    }
});

// Init
window.addEventListener('DOMContentLoaded', () => {
    switchLanguage('en');
});
