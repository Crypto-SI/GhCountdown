# Ghana Countdown Website

A beautiful countdown website tracking the journey to Ghana with family, featuring Ghana flag colors and stunning animations.

## 🎯 Features

- **Dominant Countdown Timer**: Large, eye-catching display showing days, hours, minutes, and seconds
- **Ghana Flag Colors**: Beautiful red, yellow, and green color scheme throughout
- **Animated Background Elements**:
  - Floating Ghana flag colors
  - Animated stars with the iconic black star of Ghana
  - Ghana map outline with pulsing effects
  - Particle system with gradient animations
- **Responsive Design**: Works perfectly on mobile and desktop
- **Smooth Transitions**: Micro-interactions and hover effects
- **Performance Optimized**: Uses React.memo and efficient rendering

## 🚀 Tech Stack

- **Next.js 15** with TypeScript
- **Tailwind CSS** for styling
- **React Hooks** for state management
- **Vercel** for deployment

## 📅 Target Date

Counting down to: **July 9th, 2026 at 12:00 PM (midday)**

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically with zero configuration

The `vercel.json` file is already configured for optimal deployment.

## 🎨 Customization

### Changing Target Date

Edit the target date in `src/app/page.tsx`:

```typescript
const targetDate = new Date('2026-07-09T12:00:00');
```

### Modifying Colors

Update the Ghana flag colors in `src/app/globals.css`:

```css
--ghana-red: #CE1126;
--ghana-yellow: #FCD116;
--ghana-green: #006B3F;
--ghana-black: #000000;
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and animations
│   ├── layout.tsx      # Root layout component
│   └── page.tsx        # Main page component
├── components/
│   ├── AnimatedStars.tsx    # Star animations
│   ├── CountdownTimer.tsx    # Main countdown component
│   ├── FloatingColors.tsx    # Floating flag colors
│   ├── GhanaMap.tsx         # Ghana map outline
│   ├── LoadingSpinner.tsx    # Loading component
│   └── ParticleSystem.tsx    # Particle effects
├── hooks/
│   └── useCountdown.ts       # Countdown logic hook
└── lib/
    └── countdown.ts           # Countdown utilities
```

## 🎯 Performance Features

- React.memo optimization for animated components
- Efficient particle system with reduced particle count
- CSS animations for smooth 60fps performance
- Optimized bundle size with Next.js

## 📱 Responsive Design

The website is fully responsive and works on:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop computers (1024px+)

## 🌟 Animation Details

- **Floating Colors**: Gentle floating motion with random positions
- **Stars**: Twinkling effect with the iconic black star
- **Ghana Map**: Pulsing outline with central star
- **Particles**: Dynamic movement with color variations
- **Countdown Cards**: Hover effects and smooth transitions

## 🎉 Enjoy!

Watch the countdown to your Ghana adventure with this beautiful, animated website! The combination of Ghana's national colors and smooth animations creates an exciting atmosphere for your upcoming journey.

---

*Built with ❤️ for the Ghana family trip*
