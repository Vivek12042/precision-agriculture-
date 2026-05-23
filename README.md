# Cotton Leaf Nitrogen Analyzer
### 🌾 Precision Chlorophyll Estimation & Fertilizer Prescription System

Developed by **Vivek Rajpurohit** at the **Department of Chemical Engineering, Visvesvaraya National Institute of Technology (VNIT), Nagpur**.

---

## 🔬 Scientific & Agronomic Context
This project implements a digital-colorimetric chlorophyll diagnostic system for rain-fed cotton cultivated on **black cotton soils in the Vidarbha region of Maharashtra**. 

### Soil Nutrient Variability & The Problem
In Vidarbha, available soil Nitrogen varies wildly:
* **Depleted Soils:** $\approx 170\text{ kg/ha}$
* **Fertile Soils:** Up to $400+\text{ kg/ha}$

Due to a lack of affordable real-time diagnostics, farmers over-apply Urea based on peer guidelines or visual leaf color, applying **$50\text{–}80\text{ kg N/acre}$**, well above the **ICAR-recommended agronomic limit of $32\text{–}40\text{ kg N/acre}$**. This over-fertilization results in high input costs, low nitrogen use efficiency (~33%), and severe long-term soil degradation.

This system provides cotton farmers with a real-time, low-cost plant-based nitrogen diagnostic tool using leaf photos.

---

## 💻 Mathematical Model & Code Comparison
Below is the direct translation of the scientific equations from the original **Google Colab Python notebook** into the high-performance **JavaScript browser engine**:

### 1. RGB Digital Color Analysis & Green/Red Ratio
* **Python (Colab):**
  ```python
  pixels = img.getdata()
  # Loop to sum R, G, B channels and calculate averages
  green_red_ratio = avg_g / avg_r
  ```
* **JavaScript:**
  ```javascript
  const imgData = ctx.getImageData(0, 0, 50, 50);
  const pixels = imgData.data;
  // Loop to sum channels, ignoring black background and glares
  const greenRedRatio = avgG / avgR;
  ```

### 2. SPAD Index Calibration
Estimates Soil Plant Analysis Development (SPAD) chlorophyll levels:
$$\text{SPAD} = 15 + (18 \times \text{Green/Red Ratio}) \quad [25.0 \le \text{SPAD} \le 60.0]$$
* **Python (Colab):**
  ```python
  spad_value = 15 + (18 * green_red_ratio)
  spad_value = max(25.0, min(spad_value, 60.0))
  ```
* **JavaScript:**
  ```javascript
  let spadValue = 15 + (18 * greenRedRatio);
  spadValue = Math.max(25.0, Math.min(spadValue, 60.0));
  ```

### 3. Chlorophyll Density & Nitrogen Content
Calculates active chlorophyll density ($\mu\text{g/cm}^2$) and leaf Nitrogen ($N\%$):
* **Python (Colab):**
  ```python
  chlorophyll_umol_m2 = 10 ** (spad_value ** 0.265)
  chlorophyll_ug_cm2 = chlorophyll_umol_m2 * 0.0894
  nitrogen_pct = 0.065 * spad_value + 0.6
  ```
* **JavaScript:**
  ```javascript
  const chlorophyllUmol = Math.pow(10, Math.pow(spadValue, 0.265));
  const chlorophyllDensity = chlorophyllUmol * 0.0894;
  const nitrogenPct = 0.065 * spadValue + 0.6;
  ```

### 4. Fertilizer Prescription (Deficit Split-Dose Model)
Establishes the target Nitrogen level at **$4.0\%$** and critical minimum at **$3.5\%$**:
* **$\ge 4.0\%$ N (SURPLUS):** $0\text{ kg/ha}$ Nitrogen. 
* **$3.5\%\text{ to }4.0\%$ N (OPTIMAL):** $0\text{ kg/ha}$ Nitrogen. 
* **$< 3.5\%$ N (DEFICIENT):** Active Nitrogen required ($N_{req}$ in kg/ha) = $(4.0\% - N_{\text{current}}\%) \times 100\text{ kg/ha}$.
  Urea needed = $N_{req} / 0.46$ *(since Urea is $46\%$ active Nitrogen)*.
* **Python (Colab):**
  ```python
  if nitrogen_pct < critical_minimum:
      n_deficit = target_n_pct - nitrogen_pct
      fertilizer_needed_kg_ha = n_deficit * 100
  ```
* **JavaScript:**
  ```javascript
  const nDeficit = targetNitrogenPct - nitrogenPct;
  const activeNRequired = nDeficit * 100;
  const ureaNeededHa = activeNRequired / 0.46;
  const ureaNeededAcre = ureaNeededHa / 2.471; // Convert to local Acreage units
  ```

---

## ⚡ Zero-Dependency Lightweight Implementation
The system is built as a single-page portable dashboard using only **Vanilla HTML5, CSS3, and ES6+ JavaScript**. It contains **zero external package dependencies**, ensuring it runs instantly offline on any desktop or mobile browser.

### How to Run:
1. **Clone the repository:**
   ```bash
   git clone https://github.com/Vivek12042/precision-agriculture-.git
   cd precision-agriculture-
   ```
2. **Open index.html:** Double-click the file to open it directly in Google Chrome, Safari, or Firefox.
3. **Instant Testing:** Click on any of the preloaded sample leaves ("Deficient", "Healthy", "Saturated") to verify the color averages and watch the exact math execute dynamically.

---
*Developed by Vivek Rajpurohit (VNIT Nagpur, Dept. of Chemical Engineering).*
