# 🧋 Bubble Pop Food - Interactive Bubble Tea Menu

<div align="center">
  <img src="https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind"/>
</div>

<br/>

<div align="center">
  <h3>🎮 An Interactive Digital Menu with Gamification 🧋</h3>
  <p>Browse delicious bubble tea products and win exclusive discount codes by playing our fun bubble-popping mini-game!</p>
</div>

---

## 📖 Overview

**Bubble Pop Food** is a modern, interactive digital menu application designed for bubble tea brands. It combines a sleek product catalog with a gamified experience that rewards customers with discount codes through a fun 15-second bubble-popping challenge.

### ✨ Key Features

- 🎯 **Interactive Product Menu** - Browse 10+ bubble tea products across 5 categories (Milk Teas, Fruit Teas, Toppings, Combos, Special Offers)
- 🎮 **Bubble Pop Mini-Game** - 15-second challenge to win exclusive discount codes (up to ₹50 off!)
- 🛒 **Quick Order Integration** - Direct links to Zomato & Swiggy for instant ordering
- 🔔 **FOMO Notifications** - Real-time social proof popups showing recent orders
- 🎨 **Premium UI/UX** - Stunning black & yellow theme with smooth animations
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🚀 **Lightning Fast** - Built with Vite for instant loading and hot module replacement
- 🎵 **Sound Effects** - Satisfying pop sounds for better user engagement

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** - [Download here](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/charansaikondilla/Bubble-pop-food.git
   cd Bubble-pop-food
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

The app will automatically reload when you make changes to the source code!

---

## 🏗️ Build for Production

### Local Build

Build an optimized production bundle:

```bash
npm run build
```

This creates a `dist/` folder with optimized, minified assets ready for deployment.

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

---

## 🌐 Deploy to GitHub Pages

Follow these steps to deploy your app to GitHub Pages:

### Step 1: Install gh-pages

```bash
npm install --save-dev gh-pages
```

### Step 2: Build and Deploy

Deploy to GitHub Pages with a single command:

```bash
npm run deploy
```

This will:
1. Build the production bundle
2. Create a `gh-pages` branch
3. Push the `dist/` folder to that branch

### Step 3: Enable GitHub Pages

1. Go to your repository: `https://github.com/charansaikondilla/Bubble-pop-food`
2. Click on **Settings** → **Pages** (in the sidebar)
3. Under **Source**, select branch: `gh-pages`
4. Click **Save**
5. Wait 2-3 minutes for deployment

### Step 4: Access Your Live Site

Your site will be live at:
```
https://charansaikondilla.github.io/Bubble-pop-food/
```

### 🔄 Update Deployment

Whenever you make changes:

```bash
git add .
git commit -m "Your update message"
git push origin main
npm run deploy
```

---

## 📂 Project Structure

```
bubble-pop-menu/
├── components/
│   ├── Header.tsx          # App header with logo and tagline
│   ├── Menu.tsx            # Category-filtered product listing
│   ├── ProductCard.tsx     # Individual product display cards
│   ├── StickyFooter.tsx    # Bottom navigation with CTA buttons
│   ├── GameModal.tsx       # Bubble popping game modal
│   └── Icons.tsx           # Custom SVG icon components
├── hooks/
│   └── useSound.ts         # Custom React hook for sound effects
├── constants.ts            # Products data and game offers
├── types.ts                # TypeScript type definitions
├── App.tsx                 # Main application component
├── index.tsx               # React DOM entry point
├── index.html              # HTML template
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

---

## 🎮 How to Play the Bubble Pop Game

1. **Start the Game**: Click the **"Play to Win"** button in the sticky footer
2. **Begin Challenge**: Tap **"Start"** to begin the 15-second countdown
3. **Pop Bubbles**: Tap/click the yellow bubbles as they float up
4. **Get Your Reward**: When time runs out, you'll receive an exclusive discount code
5. **Redeem Offer**: Use the code on Zomato or Swiggy to save money!

### 🎁 Available Game Offers

- **POP10** - 10% Off Any Large Milk Tea
- **FREETOP** - Free Topping With Any Order
- **BOGOPOP** - Buy 1 Get 1 on Any Fruit Tea
- **POPNSHIP** - Free Delivery via Swiggy
- **POP50** - ₹50 Off Your Next Order

*Offers are randomly awarded after each game!*

---

## 🎨 Customization Guide

### Adding New Products

Edit `constants.ts` and add your product to the `PRODUCTS` array:

```typescript
export const PRODUCTS: Product[] = [
  // ...existing products
  {
    id: 11,
    name: "Matcha Latte Supreme",
    description: "Premium Japanese matcha blended with creamy milk",
    price: "₹250",
    image: "https://picsum.photos/id/1084/200/200",
    category: Category.MilkTea,
  },
];
```

### Modifying Game Offers

Edit the `GAME_OFFERS` array in `constants.ts`:

```typescript
export const GAME_OFFERS: Offer[] = [
  { title: "20% Off Combo Deals!", code: "COMBO20" },
  // ...other offers
];
```

### Changing Theme Colors

The app uses Tailwind CSS. Update color classes in components:

- **Primary Color**: `yellow-400` (yellow accent)
- **Background**: `black`, `gray-900`, `gray-800`
- **Text**: `white`, `gray-300`, `gray-400`

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework with latest features |
| **TypeScript** | Type safety and better DX |
| **Vite** | Lightning-fast build tool |
| **Tailwind CSS** | Utility-first styling (via CDN) |
| **Custom Hooks** | Reusable logic (useSound) |
| **CSS3 Animations** | Smooth transitions and effects |

---

## 📱 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | Latest  | ✅ Fully Supported |
| Firefox | Latest  | ✅ Fully Supported |
| Safari  | Latest  | ✅ Fully Supported |
| Edge    | Latest  | ✅ Fully Supported |
| iOS Safari | 14+  | ✅ Fully Supported |
| Android Chrome | Latest | ✅ Fully Supported |

---

## 🐛 Troubleshooting

### Issue: Blank page on GitHub Pages

**Solution**: Ensure the `base` property in `vite.config.ts` matches your repository name exactly:

```typescript
export default defineConfig({
  base: '/Bubble-pop-food/', // Must match repo name!
  // ...
});
```

### Issue: Sound not playing

**Solution**: Browser autoplay policies require user interaction. The sound will work after the first bubble is popped.

### Issue: Build fails with TypeScript errors

**Solution**: Delete `node_modules` and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📜 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run deploy` | Deploy to GitHub Pages |

---

## 📄 License

This project is open source and available under the **MIT License**.

---

## 👨‍💻 Author

**Charan Sai Kondilla**

- 🌐 GitHub: [@charansaikondilla](https://github.com/charansaikondilla)
- 📧 Repository: [Bubble-pop-food](https://github.com/charansaikondilla/Bubble-pop-food)

---

## 🙏 Acknowledgments

- **React Team** - For the amazing React 19 framework
- **Vite Team** - For the blazing-fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **Picsum Photos** - For placeholder images
- **Poppins Font** - Google Fonts

---

<div align="center">
  <h3>⭐ If you like this project, please give it a star on GitHub! ⭐</h3>
  <p>Built with ❤️ by <a href="https://github.com/charansaikondilla">Charan Sai Kondilla</a></p>
  
  <br/>
  
  **🧋 Enjoy your Bubble Pop experience! 🧋**
</div>
