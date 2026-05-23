# Precision Nitrogen Management System for Cotton Cultivation
### 🌾 ML-Based Digital Leaf Diagnostics & Split-Dose Fertilizer Advisory Engine (Vidarbha Region)

[![VNIT Nagpur](https://img.shields.io/badge/Academic%20Institution-VNIT%20Nagpur-darkgreen.svg)](https://vnit.ac.in)
[![Department](https://img.shields.io/badge/Department-Chemical%20Engineering-orange.svg)]()
[![Domain](https://img.shields.io/badge/Domain-Precision%20Agriculture%20%26%20ML-blue.svg)]()
[![Target Audience](https://img.shields.io/badge/Target%20Audience-Vidarbha%20Cotton%20Farmers-gold.svg)]()
[![Language](https://img.shields.io/badge/Bilingual-English%20%2F%20मराठी-red.svg)]()

This repository houses a high-fidelity, interactive **Precision Nitrogen Management System** designed for cotton cultivation in the **Vidarbha region of Maharashtra, India**. 

Based on research developed at the **Department of Chemical Engineering, Visvesvaraya National Institute of Technology (VNIT), Nagpur**, this system translates a digital cotton leaf photograph into active chlorophyll density and nitrogen status. It integrates crop growth stages and historical fertilization to deliver a field-specific split-dose युरिया (Urea) prescription.

---

## 📸 Interactive System Preview
The system features a premium **Obsidian Glass Dashboard** containing:
1. **Interactive Leaf Analyzer**: Farmers can upload custom leaf images or choose from pre-calibrated samples. An automated **laser-line scanner animation** overlay visually simulates feature extraction.
2. **HTML5 Canvas Pixel Scanner**: Computes average digital Red, Green, and Blue densities from raw image data, filtering out background soils or glares.
3. **Core Agronomic Decision Engine**: Applies mathematical models to calculate exact yुरिया (Urea) needs in both **kg/ha** and **kg/acre** (which is highly practical for local marginal landholders).
4. **Bilingual Switcher**: Native support for **English** and **मराठी (Marathi)** to guarantee rural accessibility and digital inclusion.
5. **Printable Advisory Card**: Generates a clean, shareable agricultural report card for extension officers or farmers.

---

## 🔬 Scientific Foundation & The Data
### The Vidarbha Soil Problem
Cotton in Vidarbha is primarily rain-fed and cultivated on **black cotton soils**. Studies in the region indicate massive spatial nutrient variability:
* **Depleted Soils:** $\approx 170\text{ kg/ha}$ available Nitrogen.
* **Fertile Soils:** Up to $400+\text{ kg/ha}$ available Nitrogen.

In the absence of field-specific diagnostic tools, farmers traditionally apply fertilizer uniformly based on guesswork, peer practices, or visual leaf color. Reports show actual Urea applications range between **$50\text{–}80\text{ kg N/acre}$**, well above the **ICAR-recommended agronomic limit of $32\text{–}40\text{ kg N/acre}$**. 

This over-fertilization leads to high production costs, vegetative overgrowth, increased pest susceptibility, groundwater contamination, and **long-term soil acidification**. Crucially, **only about 33% of applied nitrogen is utilized** by the crop; the remainder is wasted or leaches.

---

## 🧮 Mathematical Model & Calibration
The application directly executes the calibrated RGB-to-SPAD equations developed in your **Google Colab notebook**:

### 1. Color Extraction & Greenness Ratio
The leaf image is parsed pixel-by-pixel, extracting the average Red ($R_{avg}$) and Green ($G_{avg}$) channels to establish the primary indicator:
$$\text{Green/Red Ratio} = \frac{G_{avg}}{R_{avg}}$$

### 2. SPAD Index Estimation
The ratio is calibrated against standard Soil Plant Analysis Development (SPAD) chlorophyll meters:
$$\text{SPAD} = 15 + (18 \times \text{Green/Red Ratio})$$
*(Clamped between $25.0$ and $60.0$ to filter out anomalous readings)*

### 3. Chlorophyll & Nitrogen Calculations
Chlorophyll mass density ($\mu\text{g/cm}^2$) and leaf nitrogen content ($N\%$) are estimated using logarithmic scaling and linear regression:
$$\text{Chlorophyll Density} = 10^{\text{SPAD}^{0.265}} \times 0.0894\ \mu\text{g/cm}^2$$
$$\text{Nitrogen } (\%) = 0.065 \times \text{SPAD} + 0.6\%$$

### 4. Split-Dose Fertilizer Prescription (Deficit Method)
Agronomic standards establish the target leaf Nitrogen level at **$4.0\%$** and the critical threshold at **$3.5\%$**:
* **$\ge 4.0\%$ N (SURPLUS):** $0\text{ kg/ha}$ Nitrogen. Warns the farmer that excess Urea degrades soil health.
* **$3.5\%\text{ to }4.0\%$ N (OPTIMAL):** $0\text{ kg/ha}$ Nitrogen. Plants are operating in safe agronomic margins.
* **$< 3.5\%$ N (DEFICIENT):** Active Nitrogen required ($N_{req}$ in kg/ha) is calculated from the deficit:
  $$\text{Nitrogen Deficit } (\%) = 4.0\% - \text{Current Nitrogen } (\%)$$
  $$N_{req} = \text{Nitrogen Deficit} \times 100\text{ kg N/ha}$$
  $$\text{Urea Required} = \frac{N_{req}}{0.46} \quad [\text{since Urea contains } 46\% \text{ active Nitrogen}]$$

### 5. Absorption Safety Locks
Even if a leaf has a nitrogen deficit, if Urea was applied less than **12 days ago** or the cumulative historical Urea applied exceeds **$150\text{ kg/ha}$**, the rule engine triggers an absorption lock:
$$\text{Prescription} = 0\text{ kg Urea (Safety Lockout)}$$
*Rationale:* Plants require time to metabolize and nitrification to occur. Adding fertilizer too quickly leads to immediate chemical runoffs.

---

## 💻 Tech Stack & Zero-Dependency Portability
To ensure maximum ease of deployment and accessibility for agricultural extension services in remote locations, the project uses a highly performant, portable architecture:
* **Frontend Structure:** Semantic HTML5 & CSS Custom Properties (CSS variables).
* **Styling & Aesthetics:** Custom CSS Grid & Flexbox, Glassmorphic glass cards, linear atmospheric background glows, and pulse laser scan keyframe animations.
* **Core Logic Engine:** Vanilla ES6+ JavaScript. Runs the image canvas parser, math functions, and bilingual translation maps purely in-browser.
* **Dependencies:** **Zero external dependencies or packages**. Highly portable—runs instantly offline on any smartphone browser.

---

## 🚀 How to Run the Project
Since this is a lightweight, high-performance static SPA, you do not need to install complex Node libraries.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Vivek12042/precision-agriculture-.git
   cd precision-agriculture-
   ```
2. **Open directly in a browser:**
   Double-click `index.html` to run it instantly.
3. **Alternatively, run a simple local web server:**
   * **Python 3:**
     ```bash
     python3 -m http.server 8000
     ```
   * **Node.js (serve):**
     ```bash
     npx serve
     ```
   Open your browser and navigate to `http://localhost:8000` or `http://localhost:3000`.

---

## 🎓 Academic Credits & Research Team
* **Submitted to:** **Dr. Sachin Mandavgane**, Professor, Department of Chemical Engineering, VNIT Nagpur.
* **Course:** Innovative Design - CML
* **VNIT Nagpur Research Team:**
  * **Vivek Rajpurohit** (BT23CME064)
  * **Dhruv Thakare** (BT23CME041)
  * **Nikhil Pandav** (BT23CME074)
  * **Sohan Sharma** (BT23CME082)
  * **Vasudeva Reddy** (BT23CME107)
  * **K. Jayanth** (BT23CME065)

---
*🌱 Precision Agriculture supports soil preservation and sustainable yields for generations. Dedicated to the hardworking cotton farmers of the Vidarbha Region.*
