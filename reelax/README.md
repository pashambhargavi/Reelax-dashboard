# 🎬 Reelax — Movie Platform Dashboard

A pixel-perfect, fully responsive React dashboard for a movie/streaming media platform. Built as part of the Reelax UI assignment using React + Vite + Tailwind CSS.

---

## 🚀 Live Demo

> Deploy to Vercel in one click — see deployment steps below.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| **React 18** | Component-based UI framework |
| **Vite 5** | Lightning-fast build tool & dev server |
| **Tailwind CSS 3** | Utility-first styling with custom design tokens |
| **Recharts** | Responsive data visualizations (area chart, donut chart) |
| **Lucide React** | Clean, consistent icon set |
| **DM Sans + Syne** | Typography pairing from Google Fonts |

---

## 📁 Project Structure

```
reelax/
├── public/
├── src/
│   ├── assets/                  # Static images & SVGs
│   ├── components/
│   │   ├── common/              # Reusable atoms
│   │   │   ├── StatCard.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── TabSwitcher.jsx
│   │   ├── layout/              # App shell components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── LayoutWrapper.jsx
│   │   └── dashboard/           # Dashboard-specific organisms
│   │       ├── AnalyticsCards.jsx
│   │       ├── RevenueChart.jsx
│   │       ├── GenreChart.jsx
│   │       ├── DataTable.jsx
│   │       └── ActivityFeed.jsx
│   ├── hooks/
│   │   └── useWindowSize.js
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   └── PlaceholderPage.jsx
│   ├── utils/
│   │   └── data.js              # Mock data
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ⚙️ Run Locally

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd reelax

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

App runs at **http://localhost:5173**

---

## 🏗️ Build for Production

```bash
npm run build
# Output goes to /dist
```

---

## ☁️ Deploy to Vercel (Recommended)

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B — GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy** ✓

### Option C — Netlify
```bash
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --prod --dir=dist
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary BG | `#0B0D14` |
| Card BG | `#181B27` |
| Accent Purple | `#7C5CFC` |
| Accent Pink | `#FC5C9C` |
| Accent Cyan | `#5CF0FC` |
| Accent Green | `#22D3A4` |
| Font Display | Syne |
| Font Body | DM Sans |

---

## ✨ Features

- **Responsive layout** — Mobile (320px), Tablet (768px), Desktop (1024px+)
- **Collapsible sidebar** with mobile overlay
- **Sticky header** with search and notification bell
- **4 KPI stat cards** with trend indicators
- **Area chart** — Revenue & subscriptions over time (tabbed time ranges)
- **Donut chart** — Genre breakdown with progress bars
- **Sortable data table** — Top movies with search, sort, context menus, pagination
- **Live activity feed** — Recent user actions with type icons

---

*Built with ❤️ for the Reelax UI Assignment*
