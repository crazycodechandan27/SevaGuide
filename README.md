# SevaGuide

**SevaGuide** is an independent government-service guidance platform for citizens in Karnataka, India.

It helps citizens understand government services — what they are, who is eligible, what documents are needed, how to apply, and where to apply through official portals.

> **Important:** SevaGuide is not an official government website. It is not affiliated with, endorsed by, or part of any government department. Always verify information at official government portals before taking action.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Internationalisation (i18n):** `next-intl` (English + Kannada)
- **Language:** TypeScript
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Data:** Structured bilingual local TypeScript data (no database)

---

## Bilingual Support (English + Kannada)

SevaGuide features complete, end-to-end bilingual support across every page, interface element, and service record.

- **English (`en`):** Clean root URLs (e.g. `/`, `/services`, `/about`, `/services/[slug]`)
- **Kannada (`kn`):** Localized prefix URLs (e.g. `/kn`, `/kn/services`, `/kn/about`, `/kn/services/[slug]`)
- **Language Selector:** Easily accessible in the navigation bar on desktop and mobile. Preserves the active page and search/filter query parameters when toggling between English and ಕನ್ನಡ. Remembers preference across sessions.
- **Search Support:** Bilingual search algorithm allows querying in both Kannada Unicode (e.g., "ಆದಾಯ", "ಪಿಂಚಣಿ", "ಪಹಣಿ", "ರೈತ") and English (e.g., "income", "pension", "land", "farmer").

---

## Getting Started

### Prerequisites

- Node.js v18 or later
- npm v9 or later

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd SevaGuide

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for English or [http://localhost:3000/kn](http://localhost:3000/kn) for Kannada.

### Build for Production

```bash
npm run build
npm run start
```

### Lint and Type Check

```bash
npm run lint
npx tsc --noEmit
```

---

## Project Structure

```
SevaGuide/
├── messages/
│   ├── en.json                     # English translation dictionary
│   └── kn.json                     # Kannada translation dictionary
│
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── globals.css             # Global styles, fonts, and Tailwind directives
│   │   └── [locale]/               # Internationalized routes (en & kn)
│   │       ├── layout.tsx          # Root localized layout (Navbar + Footer)
│   │       ├── page.tsx            # Homepage
│   │       ├── not-found.tsx       # 404 page
│   │       ├── about/
│   │       │   └── page.tsx        # About page
│   │       └── services/
│   │           ├── page.tsx        # Services directory
│   │           └── [slug]/
│   │               ├── page.tsx    # Service detail page
│   │               └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Responsive navigation + language selector
│   │   │   └── Footer.tsx          # Site footer with disclaimer
│   │   ├── services/
│   │   │   ├── ServiceCard.tsx     # Reusable bilingual service card
│   │   │   └── ServicesClient.tsx  # Client-side search + filter logic
│   │   └── ui/
│   │       └── DemoNoticeBanner.tsx  # Prototype disclaimer banners
│   │
│   ├── data/
│   │   ├── services.ts             # 8 bilingual demo services + search helpers
│   │   └── categories.ts           # 8 bilingual service categories
│   │
│   ├── i18n/
│   │   ├── routing.ts              # next-intl routing definition (en, kn)
│   │   └── request.ts              # Request-scoped locale resolver
│   │
│   ├── types/
│   │   └── service.ts              # TypeScript interfaces for localized service data
│   │
│   ├── lib/
│   │   └── utils.ts                # Utility functions (cn, formatDate, slugify)
│   │
│   └── middleware.ts               # next-intl middleware for locale negotiation
│
├── public/                         # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── README.md
```

---

## Routes Matrix

| English Route | Kannada Route | Description |
|---------------|---------------|-------------|
| `/` | `/kn` | Homepage with hero, search, categories, featured services, trust section |
| `/services` | `/kn/services` | Services directory with search and category filtering |
| `/services/[slug]` | `/kn/services/[slug]` | Individual service detail page (eligibility, documents, steps, official link) |
| `/about` | `/kn/about` | About SevaGuide — purpose, principles, scope, and disclaimer |

---

## Demo Services

The platform includes **8 demonstration service records** with full English and natural Kannada content:

1. **Income Certificate (ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ)** — Revenue Department / Nadakacheri
2. **Caste Certificate (ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ)** — Revenue Department / Nadakacheri
3. **Bhoomi RTC (ಭೂಮಿ ಆರ್‌ಟಿಸಿ - ಪಹಣಿ ಪತ್ರ)** — Revenue Department / Bhoomi
4. **Sandhya Suraksha Pension (ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಪಿಂಚಣಿ)** — Social Welfare / Seva Sindhu
5. **PM-KISAN Samman Nidhi (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)** — Agriculture Department
6. **Ayushman Bharat (ಆಯುಷ್ಮಾನ್ ಭಾರತ್ - ಆರೋಗ್ಯ ಕರ್ನಾಟಕ)** — Health Department / PM-JAY
7. **Pre-Matric Scholarship (ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ - SC/ST)** — Social Welfare / SSP
8. **Trade Licence (ಬಿಬಿಎಂಪಿ ವ್ಯಾಪಾರ ಪರವಾನಗಿ)** — BBMP Citizen Services

> All demo records are clearly labelled with `[Demonstration content — awaiting official verification]` / `[ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ — ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ]`.

---

## Milestone Status

### Milestone 01 — Completed
- [x] Project foundation and Next.js 15 App Router setup
- [x] Responsive layout with Tailwind CSS v4
- [x] 4 initial routes with structured layouts
- [x] Search and category filtering
- [x] Initial demo records

### Milestone 02 — Completed
- [x] `next-intl` internationalisation setup
- [x] English (`en`) and Kannada (`kn`) locales with `localePrefix: 'as-needed'`
- [x] Polished language selector in navigation bar (desktop & mobile)
- [x] Preservation of active URL and query parameters during language switch
- [x] Preference persistence across page reloads via cookie
- [x] Complete translation dictionaries (`messages/en.json` and `messages/kn.json`)
- [x] Full bilingual data models (`LocalizedString`) for services and categories
- [x] Bilingual search matching across English and Kannada titles, descriptions, and tags
- [x] Kannada font stack fallback (`Noto Sans Kannada`, `Nirmala UI`, `Tunga`)
- [x] Dynamic `<html lang="en">` and `<html lang="kn">`
- [x] All 25 static pages generated cleanly at build time (0 errors)

---

## Disclaimer

SevaGuide is an independent private platform and is **not an official government website**. It is not affiliated with, endorsed by, authorised by, or in any way connected to the Government of Karnataka, the Government of India, or any government department or agency.

The information provided on SevaGuide is for general informational purposes only. Always verify current requirements at official government portals before making any application.
