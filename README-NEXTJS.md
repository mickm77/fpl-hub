# FPL Optimizer - Next.js Web Application

A modern, responsive web application for Fantasy Premier League team optimization with advanced analytics and beautiful UI.

## 🚀 Features

### Web Interface
- **Modern React UI** with Tailwind CSS styling
- **Responsive Design** works on desktop, tablet, and mobile
- **Real-time Analysis** with loading states and error handling
- **Interactive Charts** and data visualizations
- **Toast Notifications** for user feedback

### Core Functionality
- **Team Analysis** - Complete squad breakdown with performance metrics
- **2-Transfer Optimization** - Find the most impactful double transfers
- **Captain Recommendations** - Data-driven captaincy suggestions
- **Injury Tracking** - Real-time player availability monitoring
- **Fixture Analysis** - Upcoming match difficulty ratings

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   # Copy environment file
   cp env.example .env
   
   # Edit .env with your settings (optional)
   # FPL_TEAM_ID=your_team_id
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📱 Usage

### Web Application
1. **Enter Team ID** on the homepage
2. **Team Analysis** - View complete squad breakdown
3. **Transfer Suggestions** - Get optimized transfer recommendations
4. **Injury Report** - Monitor player availability

### Command Line (Still Available)
```bash
npm run cli        # Full interactive CLI
npm run analyze    # Quick team analysis  
npm run optimize   # Quick transfer suggestions
npm run setup      # Setup wizard
```

## 🏗️ Architecture

### Frontend (Next.js)
```
pages/
├── index.js              # Homepage with team ID input
├── team/[teamId].js      # Team analysis page
├── analysis/[teamId].js  # Transfer analysis page
├── injuries.js           # Injury report page
└── api/                  # API routes
    ├── team/[teamId].js  # Team data API
    ├── transfers/[teamId].js # Transfer suggestions API
    └── injuries.js       # Injury data API

components/
├── Layout.js             # Main app layout
├── TeamIdInput.js        # Team ID input component
├── PlayerCard.js         # Player display component
├── TransferCard.js       # Transfer suggestion component
├── StatsCard.js          # Statistics display component
└── LoadingSpinner.js     # Loading state component
```

### Backend (Shared with CLI)
```
lib/
├── api/                  # FPL API integration
├── analysis/            # Analysis engines
├── models/              # Data models
└── utils/               # Utility functions
```

## 🎨 UI/UX Features

### Design System
- **FPL Brand Colors** - Purple, green, and blue theme
- **Tailwind CSS** - Utility-first styling
- **Heroicons** - Beautiful SVG icons
- **Framer Motion** - Smooth animations
- **React Hot Toast** - User notifications

### Responsive Layout
- **Mobile-first** design approach
- **Sidebar navigation** on desktop
- **Collapsible menu** on mobile
- **Touch-friendly** buttons and interactions

### User Experience
- **Loading states** for all API calls
- **Error handling** with retry options
- **Form validation** for team ID input
- **Local storage** for team ID persistence
- **Real-time feedback** with toast notifications

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# CLI scripts (backward compatibility)
npm run cli          # Interactive CLI
npm run analyze      # Quick analysis
npm run optimize     # Quick optimization
npm run setup        # Setup wizard
```

### Environment Variables
```bash
# Optional configuration
FPL_TEAM_ID=123456          # Default team ID
FORM_WEIGHT=0.3             # Form importance weight
FIXTURE_WEIGHT=0.4          # Fixture importance weight
VALUE_WEIGHT=0.2            # Value importance weight
INJURY_WEIGHT=0.1           # Availability importance weight
REQUEST_DELAY=1000          # API request delay (ms)
MAX_RETRIES=3               # API retry attempts
```

## 📊 API Endpoints

### Team Analysis
```
GET /api/team/[teamId]
```
Returns complete team analysis including squad composition, player performance, and issues.

### Transfer Suggestions
```
GET /api/transfers/[teamId]
```
Returns transfer recommendations including 2-transfer optimization, captain suggestions, and strategic advice.

### Injury Report
```
GET /api/injuries
```
Returns league-wide injury and availability report.

## 🚀 Deployment

### Vercel (Recommended)
1. **Connect to Vercel:**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Configure environment variables** in Vercel dashboard

3. **Deploy:**
   ```bash
   vercel --prod
   ```

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- **Netlify** - Static site generation
- **Railway** - Full-stack deployment  
- **Heroku** - Container deployment
- **AWS** - Lambda functions
- **DigitalOcean** - App Platform

## 🔒 Security

### API Protection
- **CORS headers** configured for API routes
- **Request validation** for team IDs
- **Error handling** prevents data leaks
- **Rate limiting** respects FPL API limits

### Data Privacy
- **No user data stored** on server
- **Local storage only** for team ID
- **Direct FPL API calls** - no data caching
- **Client-side processing** for sensitive calculations

## 🎯 Performance

### Optimization Features
- **Next.js optimizations** - Image optimization, code splitting
- **Lazy loading** - Components loaded on demand
- **API caching** - Browser caching for static data
- **Responsive images** - Optimized for different screen sizes
- **Minimal JavaScript** - Only load what's needed

### Loading Performance
- **Progressive loading** - Show UI while data loads
- **Skeleton screens** - Placeholder content during loading
- **Error boundaries** - Graceful error handling
- **Retry mechanisms** - Automatic retry on failure

## 📈 Analytics Integration

### Supported Platforms
- **Google Analytics** - Page views and user interactions
- **Plausible** - Privacy-friendly analytics
- **Vercel Analytics** - Built-in performance monitoring
- **Custom tracking** - Event-based analytics

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create feature branch
3. Install dependencies: `npm install`
4. Start dev server: `npm run dev`
5. Make changes and test
6. Submit pull request

### Code Style
- **ESLint** configuration included
- **Prettier** for code formatting
- **TypeScript** support available
- **Component-based** architecture

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

### Troubleshooting
- Check browser console for errors
- Verify team ID is correct
- Ensure FPL servers are accessible
- Try clearing browser cache

### Getting Help
- Check documentation in `/docs`
- Review GitHub issues
- Join community discussions
- Contact support team

---

**Ready to optimize your FPL team with a beautiful web interface!** 🚀

