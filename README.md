# Outbreak Pulse Monitor
### AU Health Intelligence · Dashboard 01

Real-time disease surveillance and IHR compliance monitoring across African Union member states — integrating Africa CDC IDSR data, WHO AFRO event-based surveillance, and IHR SPAR scores.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Recharts](https://img.shields.io/badge/Recharts-2.10-green)

---

## What This Is

A tactical field intelligence dashboard monitoring disease outbreak events, IHR core capacity scores, and disease threat profiles across the African Union. Designed for public health emergency operations contexts — not committee rooms.

Unlike European health surveillance which tracks efficiency gaps, this platform tracks **absolute fragility**: IHR scores below functional thresholds, health ministries operating under crisis conditions, and active outbreaks in health systems with inadequate response capacity.

---

## Data Sources

| Source | What It Provides |
|--------|-----------------|
| Africa CDC Weekly Surveillance Reports 2022–2023 | Active outbreak events, case counts, CFR |
| WHO AFRO IDSR Reports | Integrated Disease Surveillance and Response data |
| WHO IHR SPAR 2022 | State Party Annual Reports — IHR core capacity scores |
| Africa CDC Event-Based Surveillance (EBS) | Real-time event detection and alert status |
| WHO HEPR 2023 | Health Emergency Preparedness, Response and Resilience assessments |

---

## Key Metrics

- **IHR Score**: WHO SPAR composite (0–100) measuring core capacity across detection, notification, response
- **Alert Level**: 1 (Critical) → 4 (Low) event classification
- **Reporting Timeliness**: % of outbreak events reported to Africa CDC within 48 hours
- **Verification Rate**: % of alerts verified within 24 hours
- **CFR**: Case Fatality Rate by outbreak event

---

## Quick Start

```bash
git clone https://github.com/au-health-intelligence/outbreak-pulse-monitor
cd outbreak-pulse-monitor
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Windows:**
```cmd
cd C:\Users\YourName\Downloads\outbreak-pulse-monitor
npm install
npm run dev
```

---

## Architecture

- **Next.js 14 App Router** — server components process surveillance data
- **TypeScript** — all outbreak and surveillance entities fully typed
- **Tailwind CSS** — utility base with custom tactical field aesthetic
- **Recharts** — BarChart for IHR scores and disease mortality profiles
- **Google Fonts** — IBM Plex Mono + IBM Plex Sans

Data is embedded in `/app/api/data/route.ts`. In a production Africa CDC environment, this connects to the Africa CDC Public Health Emergency Operations Centre (PHEOC) data feeds and WHO AFRO IDSR API.

---

## Aesthetic

Tactical field operations — pure black, IBM Plex Mono throughout, scanline overlay, blinking active alert indicators, live ticker feed, zero decorative elements. Designed to feel like an emergency operations centre monitor, not a dashboard.

Distinct from the Brain Drain Intelligence Tracker (dark cartographic/amber) by design — same suite, completely different visual language and urgency register.

---

## Coverage

- **Countries**: 15 AU member states (representative coverage across all 5 AU regions)
- **Active Outbreak Events**: 12 tracked events (2022–2023)
- **Disease Profiles**: 8 priority pathogens
- **Regional Summaries**: 5 AU geographic regions
- **Reference Year**: 2022–2023

---

## Author

**Ofile Mfetane** — Health systems data analyst and developer based in Botswana.
Building applied analytics tools for African and European public health and policy research contexts.

[LinkedIn](https://linkedin.com/in/ofile-mfetane) · [Medium](https://medium.com/@ofilemfetane) · [GitHub](https://github.com/eu-health-intelligence)

---

## Licence

MIT — use freely. Cite original data sources when reproducing outputs.
