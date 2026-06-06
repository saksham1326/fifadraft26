# ⚽ FIFA Fantasy Draft 2026

A premium FIFA Ultimate Team-inspired fantasy league website for the World Cup 2026, built with React, Vite, Tailwind CSS, and Firebase.

## 🏆 Features

- **Live Leaderboard** – auto-sorted by points with podium and rank movement indicators
- **FIFA-style Player Cards** – gold card design with ratings, flags, position, and fantasy points
- **Captain / Vice-Captain System** – 2× and 1.5× point multipliers
- **Team Details Page** – formation view showing top 4 ATT, 4 MID, 2 DEF, 1 GK
- **Player Gallery** – search, filter by position and country
- **Statistics Page** – bar charts, top scorers, country rankings, team comparisons
- **Admin Panel** – protected CRUD for players, teams, point updates, reset
- **Real-time Firestore** – live point updates across all pages
- **Dark FIFA Theme** – gold, blue, and green accents with smooth animations

---

## 👥 Owners / Teams

| Owner    | Team Name        |
|----------|-----------------|
| Saksham  | Saksham FC      |
| Sujal    | Sujal United    |
| Jagdeep  | Jagdeep XI      |
| Rajdeep  | Rajdeep Stars   |
| Rushi    | Rushi Rovers    |
| Shlok    | Shlok City      |
| Jayesh   | Jayesh United   |
| Akash    | Akash Athletic  |

---

## 🚀 Setup & Installation

### 1. Clone / Extract the project
```bash
# Navigate to project folder
cd fifa-fantasy-2026
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Firebase

**Step 1:** Go to [Firebase Console](https://console.firebase.google.com) and create a new project.

**Step 2:** Enable these services:
- Authentication → Email/Password
- Firestore Database
- Storage
- Hosting

**Step 3:** Get your config from **Project Settings → Your Apps → Web App → Config**

**Step 4:** Replace the config in `src/firebase/config.js`:
```js
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "123456789",
  appId: "YOUR_APP_ID"
};
```

**Step 5:** Update `.firebaserc` with your project ID:
```json
{
  "projects": {
    "default": "YOUR_FIREBASE_PROJECT_ID"
  }
}
```

### 4. Create Admin User in Firebase

1. Go to Firebase Console → Authentication → Add user
2. Email: `admin@fifafantasy2026.com` (or any email)
3. Set a password

Then update the `admins` collection to match your email. In `src/firebase/seedData.js`, the admin doc is:
```js
{ email: 'admin@fifafantasy2026.com', role: 'superadmin' }
```

### 5. Seed the Database

After configuring Firebase, start the dev server and login as admin, then click **"Seed Initial Data"** in the Admin Panel → Overview tab.

Or run from browser console after importing:
```js
import { seedDatabase } from './src/firebase/seedData.js'
await seedDatabase()
```

### 6. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

---

## 🌐 Firebase Hosting Deployment

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Build for production
npm run build

# Deploy to Firebase Hosting
firebase deploy
```

After deployment, your app is live at:
`https://YOUR_PROJECT_ID.web.app`

To deploy only hosting (not Firestore rules):
```bash
firebase deploy --only hosting
```

---

## 📁 Project Structure

```
fifa-fantasy-2026/
├── public/
├── src/
│   ├── firebase/
│   │   ├── config.js          # Firebase configuration ⚠️ Update this
│   │   └── seedData.js        # Initial data for all 8 teams
│   ├── context/
│   │   ├── AuthContext.jsx    # Firebase Auth + admin check
│   │   └── AppContext.jsx     # Global state + Firestore listeners
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Navbar.jsx     # Responsive navigation
│   │   │   └── Layout.jsx     # Page wrapper
│   │   ├── UI/
│   │   │   ├── FifaCard.jsx   # ⭐ FIFA Ultimate Team player card
│   │   │   ├── OwnerCard.jsx  # Leaderboard row card
│   │   │   ├── StatCard.jsx   # Statistics widget
│   │   │   └── LoadingScreen.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Home.jsx           # Dashboard + highlights
│   │   ├── Leaderboard.jsx    # Podium + full standings
│   │   ├── TeamDetails.jsx    # Squad + formation view
│   │   ├── Players.jsx        # Player gallery + filters
│   │   ├── Statistics.jsx     # Charts + comparisons
│   │   ├── Login.jsx          # Admin login
│   │   └── Admin/
│   │       └── AdminDashboard.jsx  # CRUD panel
│   ├── App.jsx                # Routes
│   ├── main.jsx
│   └── index.css              # Tailwind + custom styles
├── firebase.json
├── firestore.rules
├── firestore.indexes.json
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🗄️ Firestore Database Schema

### `owners` collection
```
{
  id: "owner1",
  ownerName: "Saksham",
  teamName: "Saksham FC",
  totalPoints: 0,          // auto-calculated
  rank: 1,
  previousRank: 1,
  color: "#f5a623"         // team color
}
```

### `players` collection
```
{
  id: "p1",
  playerName: "Vinicius Jr",
  country: "Brazil",
  countryCode: "br",        // for flag (flagcdn.com)
  position: "ATT",          // GK | DEF | MID | ATT
  fifaRating: 92,
  imageUrl: "",
  fantasyPoints: 0,
  ownerId: "owner1"
}
```

### `teams` collection
```
{
  id: "team1",
  ownerId: "owner1",
  squad: ["p1", "p2", ...], // player IDs
  captain: "p6",            // 2× multiplier
  viceCaptain: "p2"         // 1.5× multiplier
}
```

### `admins` collection
```
{
  id: "admin1",
  email: "admin@fifafantasy2026.com",
  role: "superadmin"
}
```

---

## ⚙️ Admin Panel Guide

1. Navigate to `/login` and sign in with your admin credentials.
2. You're redirected to `/admin`.

**Overview tab:** Seed initial data, view summary stats.

**Players tab:** Add / edit / delete players, upload images, update points.

**Teams tab:** Assign players to owners, set captain and vice-captain.

**Points tab:** Update fantasy points per player individually or in bulk. Reset all points at season end.

---

## 🎨 Theming

Colors are defined in `tailwind.config.js`:
- `fifa-dark` — main background
- `fifa-gold` — primary accent (`#f5a623`)
- `fifa-blue` — secondary accent (`#1e90ff`)
- `fifa-green` — tertiary accent (`#00d084`)

---

## 📱 Pages

| Route | Page |
|-------|------|
| `/` | Home / Dashboard |
| `/leaderboard` | Full Standings |
| `/team/:ownerId` | Team Details |
| `/players` | Player Gallery |
| `/statistics` | Stats & Charts |
| `/login` | Admin Login |
| `/admin` | Admin Dashboard |

---

## 🏅 Scoring Rules

- Base points: set per player in admin panel
- Captain (C): **2× points**
- Vice-Captain (VC): **1.5× points**
- Total team points = sum of all (player points × multiplier)

---

*Built for the FIFA World Cup 2026 Fantasy Draft — Saksham, Sujal, Jagdeep, Rajdeep, Rushi, Shlok, Jayesh, Akash.*
