# CineVerse 🎬

**The Open Creative Economy for Independent Cinema**

CineVerse is a revolutionary platform designed to bridge the gap between filmmakers, artists, investors, and fans. It acts as an open-source ecosystem where independent stories are developed, funded, produced, and distributed collaboratively. Every contributor becomes a stakeholder in the universe they help build.

## ✨ Features

CineVerse is structured around five core pillars:

1. **Community (ಸಮುದಾಯ)**
   - Join genre and role-based groups.
   - Share your work-in-progress, pitch ideas, and find collaborators.
   - Staggered glassmorphic feed with rich interactive media cards.
2. **Creation Studio (ಸೃಷ್ಟಿ ಸ್ಟುಡಿಯೋ)**
   - Dedicated script rooms, media vaults, asset libraries, and Kanban boards for active projects.
3. **Talent Marketplace (ಪ್ರತಿಭಾ ಮಾರುಕಟ್ಟೆ)**
   - Discover paid and equity-based roles across all filmmaking disciplines (directors, writers, editors, VFX artists, etc.).
4. **Investment Engine (ಹೂಡಿಕೆ ಯಂತ್ರ)**
   - Micro-invest (starting at ₹500+) in promising independent cinema and earn proportional revenue share.
5. **Distribution (ವಿತರಣೆ)**
   - A native screening room and pipelines to YouTube, OTT platforms, and film festivals.

## 💎 Aesthetics & UI/UX

This project boasts a **premium, cinematic design** leveraging modern web aesthetics:
- **Glassmorphism**: Beautiful translucent blurring (`backdrop-filter`) creates depth across sidebars and post cards.
- **Dynamic Lighting & Glows**: Cinematic gold accents and drop shadows that illuminate dynamically on hover.
- **Micro-animations**: Smooth staggered cascading animations (`fadeUp`) when rendering feed items, creating a polished app-like feel.
- **Vector Iconography**: Powered by `lucide-react` for crisp, professional UI icons.

## 🛠 Tech Stack

- **Framework**: [Next.js 16+ (App Router)](https://nextjs.org/)
- **Library**: [React 19](https://react.dev/)
- **Styling**: Vanilla CSS Modules (with advanced custom properties, animations, and glassmorphism)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build Tool**: Turbopack

## 🚀 Getting Started

Follow these instructions to run the CineVerse platform locally.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sagarverse/CineVerse.git
   cd CineVerse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open the app:**
   Open [http://localhost:3000](http://localhost:3000) in your browser to explore the cinematic universe.

## 📂 Project Structure

- `/src/app`: Contains the Next.js App Router pages (Home, Community, Invest, Studio, Talent, Distribution).
- `/src/components`: Reusable UI components (Navbar, Footer, etc.).
- `/src/data`: Mock data structures powering the frontend feeds and features.
- `/src/app/globals.css`: Global CSS tokens, cinematic color palettes, and global `@keyframes`.

## 🤝 Contributing

We welcome contributions to make independent cinema more accessible! Please feel free to submit a Pull Request or open an issue.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
