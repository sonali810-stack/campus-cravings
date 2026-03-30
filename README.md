# Campus Cravings — Next.js + Tailwind CSS Migration

## 🚀 Project Location
```
c:\Users\sonal\Downloads\campus-cravings-project-main\campus-cravings\
```

## ▶️ Run the app
```bash
cd campus-cravings
npm run dev
```
Open **http://localhost:3000**

---

## ✅ What was done

### Tech Stack Migration
| Before | After |
|--------|-------|
| Plain HTML/CSS/JS | **Next.js 16 (App Router)** |
| Vanilla CSS | **Tailwind CSS v4** |
| CDN Firebase scripts | **Firebase SDK v10 (npm)** |
| Bootstrap | Removed — custom design system |
| Multiple HTML files | Proper Next.js pages/routing |

---

## 📁 New Project Structure

```
campus-cravings/
├── app/
│   ├── page.tsx          → Home page
│   ├── menu/page.tsx     → Menu + Cart (Firebase RT DB)
│   ├── login/page.tsx    → Login (Email + Google)
│   ├── signup/page.tsx   → Signup
│   ├── about/page.tsx    → About Us
│   ├── contact/page.tsx  → Contact Us
│   ├── gallery/page.tsx  → Photo Gallery
│   ├── layout.tsx        → Root layout
│   └── globals.css       → Global styles + custom animations
├── components/
│   ├── Navbar.tsx        → Responsive nav with auth state
│   └── Footer.tsx        → Footer with links
├── lib/
│   └── firebase.ts       → Firebase config (Auth + RT DB)
└── public/               → All food images copied over
```

---

## 🔥 Firebase Integration
- **Auth**: Email/Password + Google Sign-In
- **Realtime DB**: Menu items fetched live, Cart persisted to Firebase
- Firebase Config ID: `campus-cravings-c4327`

## 🎨 UI Enhancements
- **Dark mode** premium design (#0a0a0a background)
- **Glassmorphism** cards throughout
- **Orange gradient** accent color system
- **Smooth animations**: float, fadeInUp, shimmer, pulse-glow
- **Real food images** from original project used in menu & gallery
- **Responsive** navbar with hamburger menu
- **Password strength** indicator on signup
- **Cart drawer** with Firebase-synced items
- **Gallery lightbox** modal
- **Contact form** with validation
