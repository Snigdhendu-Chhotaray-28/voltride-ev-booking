# VoltRide — EV Booking & Fleet Platform

VoltRide is a modern electric vehicle booking and fleet management platform built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion** (designed for integration with **Supabase**). It lets users locate nearby EVs, check real-time battery levels, reserve rides seamlessly, and manage bookings with live fleet telemetry.

## Features Implemented

- **Animated `0% → 100%` Charging Preloader & Slide-Up Reveal**
  - Fullscreen boot screen with a smooth `00%` to `100%` percentage counter, circular charge gauge, live `V DC` / `kW` telemetry, scanning beam, dynamic status messages, and shimmering battery progress bar.
  - At `100%`, the curtain sweeps smoothly **upward** to reveal the live EV booking application underneath.
  - Includes a **Replay Intro** button in the navbar to re-trigger the animation anytime.
- **Animated EV Booking Hero Section**
  - Dark obsidian studio aesthetic with custom EV hero imagery, subtle zoom-settle entrance, and radial vignette lighting.
  - Staggered entrance animations for the headline, live fleet badge, quick booking console (`Sedan` / `SUV` / `City`, pickup hub, pickup date, live rate & range preview), and telemetry metrics.
  - Floating live HUD cards for fast-charge station output (`150 kW DC`) and featured EV battery status (`94%`).
- **Interactive Fleet Preview & Instant Reservation Modal**
  - Browse available EV models with live battery bars, range, charging speed, and hourly pricing.
  - Search and reserve rides directly via the interactive modal.

## Tech Stack

- **Frontend:** React 19, Vite 6
- **Styling:** Tailwind CSS 4, Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- **Animations & Icons:** Framer Motion 12, Lucide React
- **Planned Backend:** Supabase (Auth, Database, Realtime fleet tracking)

## Project Structure

```text
voltride-ev-booking/
├── public/
│   └── images/
│       └── hero-ev.jpg          # Studio EV hero visual
├── src/
│   ├── components/
│   │   ├── Preloader.jsx        # 0%–100% loader & slide-up curtain reveal
│   │   ├── Navbar.jsx           # Floating glassmorphic navigation & Replay Intro
│   │   ├── Hero.jsx             # Animated hero section & quick booking widget
│   │   ├── FleetPreview.jsx     # Live fleet grid & platform highlights
│   │   └── BookingModal.jsx     # Filtered EV search & instant reservation modal
│   ├── data/
│   │   └── fleet.js             # Vehicle classes, models, pickup hubs & stats
│   ├── App.jsx                  # Root layout & intro/modal orchestration
│   ├── index.css                # Tailwind theme & keyframe animations
│   └── main.jsx                 # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ (tested with Node 24)
- npm

### Installation & Run

```powershell
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Next Steps

- Connect Supabase for live vehicle inventory, user authentication, and persistent bookings.
- Add interactive station map and admin live fleet analytics dashboard.
