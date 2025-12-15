# Leo Foods AI Proposal - Interactive Presentation

A professional, interactive scrollytelling presentation website for selling AI automation services to Leo Foods' board of directors.

## Tech Stack

- **React 18** - Modern UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **Framer Motion** - Animation library
- **React Intersection Observer** - Scroll detection
- **React CountUp** - Animated number counters

## Project Structure

```
src/
├── components/
│   ├── Navigation.js        # Fixed navigation with section links
│   ├── ScrollProgress.js    # Progress bar indicator
│   ├── BackToTop.js         # Floating back-to-top button
│   ├── AnimatedSection.js   # Scroll-triggered animation wrapper
│   ├── AnimatedCounter.js   # Animated number counter
│   └── ROICalculator.js     # Reusable ROI calculator component
├── sections/
│   ├── HeroSection.js           # Section 1: The Hook (losses)
│   ├── AIWindowSection.js       # Section 2: AI Window
│   ├── WhoWeAreSection.js       # Section 3: Pedicel intro
│   ├── OperationsAgentSection.js # Section 4a: Operations Agent
│   ├── ProcurementAgentSection.js# Section 4b: Procurement Agent
│   ├── SalesAgentSection.js     # Section 4c: Sales Agent
│   ├── RetainerSection.js       # Section 5: Monthly Retainer
│   ├── PhasedRolloutSection.js  # Section 6: Implementation Plan
│   ├── WhyNowSection.js         # Section 7: Urgency
│   └── NextStepsSection.js      # Section 8: CTA
├── App.js                   # Main application component
├── index.js                 # Application entry point
└── index.css                # Global styles and Tailwind
```

## Local Development

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Clone or download the project:
```bash
cd "Leo´s Proposal"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Deployment to Vercel (Free Tier)

### Option 1: Via Vercel CLI

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy from the project directory:
```bash
vercel
```

4. Follow the prompts to configure your project.

### Option 2: Via GitHub + Vercel Dashboard

1. Push your code to a GitHub repository:
```bash
git init
git add .
git commit -m "Initial commit - Leo Foods AI Proposal"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign up/login.

3. Click "New Project".

4. Import your GitHub repository.

5. Vercel will auto-detect React and configure build settings:
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

6. Click "Deploy".

### Option 3: Manual Deploy via Vercel Dashboard

1. Build the project locally:
```bash
npm run build
```

2. Go to [vercel.com](https://vercel.com) and sign up/login.

3. Drag and drop the `build/` folder into the Vercel dashboard.

## Customization

### Updating Contact Information

Edit `src/sections/NextStepsSection.js`:
```javascript
const contactInfo = {
  company: 'Pedicel Marketing',
  contact: 'Your Name',
  email: 'your@email.com',
  phone: '+34 XXX XXX XXX'
};
```

### Updating Financial Figures

Each section has its own data constants at the top of the file. For example, in `OperationsAgentSection.js`:
```javascript
const valueTable = [
  {
    benefit: 'Benefit Name',
    calculation: 'How it was calculated',
    annual: 12000  // Annual value in euros
  }
];
```

### Updating ROI Calculator Defaults

Each agent section has a `defaultValues` object and `sliders` array that can be customized:
```javascript
const defaultValues = {
  adminSalary: 26000,
  mdHoursPerWeek: 8,
  // ...
};
```

### Colors and Branding

Edit `tailwind.config.js` to update the color scheme:
```javascript
colors: {
  primary: {
    50: '#f0f9f4',
    // ... update green shades
  },
  secondary: {
    50: '#fff8f1',
    // ... update orange shades
  }
}
```

## Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Smooth Animations** - Scroll-triggered animations using Framer Motion
- **Interactive Charts** - Recharts visualizations for data presentation
- **ROI Calculators** - Interactive sliders to personalize projections
- **Progress Indicator** - Shows reading progress through the presentation
- **Section Navigation** - Fixed nav with active section highlighting
- **Print Styles** - Optimized for PDF export

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

The site is optimized for performance with:
- Code splitting via React.lazy (can be added)
- Optimized images
- Minimal bundle size
- Efficient re-renders

## License

Private - For presentation purposes only.
