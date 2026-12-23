# COCOMO II.2000 & COCOMO 81 Engineering Report — `lxwstxr` (`@lxwstxr`)

- **Repository:** https://github.com/cyberia-org/lxwstxr
- **Web Report (GitHub Pages):** https://cyberia-org.github.io/lxwstxr/cocomo.html
- **Reference:** [YouTube `@lxwstxr`](https://youtube.com/@lxwstxr)
- **Model:** COCOMO II.2000 Post-Architecture (Nominal, Classical Calibrated, AI-Tools Calibrated) & Basic COCOMO 81
- **Exchange Rate:** `85 INR = 1 USD` (loaded annual rate `$11,257.20/PM`, `152 hrs/PM`)
- **Excluded From SLOC:** `.git/`, `target/`, `pkg/`, `Cargo.lock`, `docs/COCOMO-2000-REPORT.md`, `web/cocomo.html`, binary assets (`web/assets/avatar.jpg`)

---

## 1. Source Lines of Code (SLOC) Breakdown

| Component / Language | Files | Total Lines | Blank | Comments | SLOC |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Web Frontend (`web/`) | 3 | 771 | 91 | 1 | **679** |
| Rust (`crates/*`) | 4 | 355 | 29 | 8 | **318** |
| Manifests, CI & Scripts | 3 | 66 | 6 | 0 | **60** |
| Markdown Docs (`README.md`) | 1 | 24 | 6 | 0 | **18** |
| Other Config (`.gitignore`, `LICENSE`) | 2 | 23 | 4 | 0 | **19** |
| **Code, Configs & Build Subtotal** | **10** | — | — | — | **1,057** |
| **All Tracked Text Total** | **13** | — | — | — | **1,094** |

---

## 2. COCOMO II.2000 & COCOMO 81 Estimates (USD & INR)

### A. Code, Configs & Build Only ($K = 1.057$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 1.057 | 2.54 | 386.7 | 3.56 | 0.71 | **$28,637** | **24,34,105** |
| Basic COCOMO 81 — Semi-Detached | 1.057 | 3.19 | 485.2 | 3.75 | 0.85 | **$35,935** | **30,54,461** |
| COCOMO II.2000 — Nominal | 1.057 | 3.12 | 475.0 | 5.27 | 0.59 | **$35,177** | **29,90,005** |
| COCOMO II.2000 — Classical Calibrated | 1.057 | 1.44 | 219.5 | 4.10 | 0.35 | **$16,258** | **13,81,958** |
| COCOMO II.2000 — AI-Tools Calibrated | 1.057 | 0.64 | 96.9 | 3.22 | 0.20 | **$7,175** | **6,09,908** |

### B. All Tracked Text ($K = 1.094$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 1.094 | 2.64 | 400.9 | 3.61 | 0.73 | **$29,690** | **25,23,648** |
| Basic COCOMO 81 — Semi-Detached | 1.094 | 3.32 | 504.3 | 3.80 | 0.87 | **$37,347** | **31,74,461** |
| COCOMO II.2000 — Nominal | 1.094 | 3.25 | 493.3 | 5.34 | 0.61 | **$36,533** | **31,05,303** |
| COCOMO II.2000 — Classical Calibrated | 1.094 | 1.50 | 227.4 | 4.15 | 0.36 | **$16,842** | **14,31,593** |
| COCOMO II.2000 — AI-Tools Calibrated | 1.094 | 0.66 | 100.1 | 3.25 | 0.20 | **$7,417** | **6,30,437** |

---

## 3. Executive Summary

| Key Metric | Code & Configs Only | All Tracked Text |
| :--- | ---: | ---: |
| **Codebase Size** | **1,057 SLOC** (`10` files) | **1,094 SLOC** (`13` files) |
| **COCOMO II.2000 — Nominal** | **3.12 PM** · 5.27 mo · **$35,177** (`29,90,005 INR`) | 3.25 PM · 5.34 mo · **$36,533** (`31,05,303 INR`) |
| **COCOMO II.2000 — Classical Calibrated** | **1.44 PM** · 4.10 mo · **$16,258** (`13,81,958 INR`) | 1.50 PM · 4.15 mo · **$16,842** (`14,31,593 INR`) |
| **COCOMO II.2000 — AI-Tools Calibrated** | **0.64 PM** · 3.22 mo · **$7,175** (`6,09,908 INR`) | 0.66 PM · 3.25 mo · **$7,417** (`6,30,437 INR`) |

---

## 4. Methodology & Calibration Equations

Post-Architecture equations (Boehm et al., 2000): `E = 2.94 · K^E_exp · EAF`, `T = 3.67 · E^F`, `P = E / T`, `Cost_USD = E · $11,257.20`, `Cost_INR = Cost_USD × 85`.

- **Nominal:** `ΣSF = 18.97`, `E_exp = 1.0997`, `F = 0.31794`, `EAF = 1.000000`
- **Classical Calibrated:** `ΣSF = 11.56`, `E_exp = 1.0256`, `F = 0.30312`, `EAF = 0.464095`
- **AI-Tools Calibrated:** `ΣSF = 5.22`, `E_exp = 0.9622`, `F = 0.29044`, `EAF = 0.205543` (`TOOL = Very High`)

---

## 5. AI Tools (Pro LLM) & 2-Laptop Depreciation Cost Analysis (USD & INR)

| Cost Scenario | LLM Share (USD / INR) | HW Depr. (USD / INR) | Total Direct (USD) | Total Direct (INR) | vs. Classical | vs. AI-Tools | Direct Savings |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1-Month Actual Sprint (7.0% pro-rata HW) | $25 / 2,095 | $2 / 155 | **$26** | **2,250** | **614x** | **271x** | 99.63% |
| COCOMO II.2000 AI-Tools (3.22 mo, full 2 laptops) | $25 / 2,095 | $84 / 7,156 | **$109** | **9,251** | **149x** | **66x** | 98.48% |
| COCOMO II.2000 Classical (4.10 mo, full 2 laptops) | $25 / 2,095 | $107 / 9,117 | **$132** | **11,212** | **123x** | **54x** | 98.16% |
| Full 100% CapEx Upper Bound (7.0% of $941 / 80,000 INR) | $25 / 2,095 | $66 / 5,587 | **$90** | **7,682** | **180x** | **79x** | 98.74% |

<!-- BEGIN_BRAIN_DATA_ADDENDUM -->

---

## Antigravity Brain Data & AI Session Telemetry (`COCOMO II.2000 AI-Tools Calibrated Addendum`)

> Measured from `/home/userland/.gemini/antigravity-cli/brain` across **2** attributed AI session(s) and enriched via `gh` for `cyberia-org/lxwstxr`.

| Metric | Value |
| :--- | ---: |
| **GitHub Repository (`gh`)** | [`cyberia-org/lxwstxr`](https://github.com/cyberia-org/lxwstxr) (Public, `162 KB` on GitHub) |
| **Primary Language (`gh`)** | `HTML` |
| **Attributed AI Sessions** | **2** |
| **Deduplicated Brain Data** | **1.09 MB** (`1,116.5 KB`) |
| **Raw Brain On-Disk Footprint** | 1.41 MB (`1,439.4 KB`) |
| **Estimated AI Tokens (`chars / 4`)** | **18,931** tokens |
| **Recorded Tool Calls** | 0 |
| **Brain Density (`KB / Code SLOC`)** | `1.02 KB/SLOC` (`17.4 tokens/SLOC`) |
| **Brain-to-GitHub Repo Size Ratio** | `6.89x` |
| **COCOMO II.2000 AI-Tools Calibrated Cost** | **$7,397** (`6,28,774 INR`, `0.66 PM`) |
| **Brain-Weighted Pro LLM Allocation (1.28% share)** | **$5** (`385 INR`) |

### Brain Data Category Breakdown (Deduplicated)

| Brain Category | Size (KB) | Size (MB) | Share |
| :--- | ---: | ---: | ---: |
| Transcripts (`transcript_full.jsonl`) | 163.5 KB | 0.16 MB | 14.6% |
| Steps, Tasks & Messages | 78.9 KB | 0.08 MB | 7.1% |
| Scratch Scripts (`scratch/`) | 129.4 KB | 0.13 MB | 11.6% |
| Artifacts & Media (`.md`, `.png`, `.jpg`) | 744.8 KB | 0.73 MB | 66.7% |

<!-- END_BRAIN_DATA_ADDENDUM -->
