# Next.js Module Resolution Fixes

## 🐛 Issues Fixed

### 1. Import/Require Syntax Error
**Problem**: Next.js API routes were using ES6 `import` statements instead of CommonJS `require`

**Fix Applied**: 
- Changed all `import` statements to `require()` in API route files
- Updated paths in:
  - `pages/api/team/[teamId].js`
  - `pages/api/transfers/[teamId].js` 
  - `pages/api/injuries.js`

### 2. Incorrect File Structure
**Problem**: `fplApi.js` was in wrong directory location

**Fix Applied**:
- Created `lib/api/` directory
- Moved `lib/fplApi.js` to `lib/api/fplApi.js`
- Updated import paths to match new structure

## ✅ Current Structure

```
lib/
├── api/
│   └── fplApi.js           # ✅ FPL API integration
├── analysis/
│   ├── fixtureAnalyzer.js  # ✅ Fixture analysis
│   ├── injuryTracker.js    # ✅ Injury tracking
│   ├── optimizer.js        # ✅ Team optimization
│   └── playerAnalyzer.js   # ✅ Player analysis
├── models/
│   ├── Player.js           # ✅ Player model
│   └── Team.js             # ✅ Team model
└── utils/
    ├── config.js           # ✅ Configuration
    └── helpers.js          # ✅ Utility functions
```

## 🚀 How to Start

### Option 1: Development Server
```bash
npm run dev
```
Then open: http://localhost:3000

### Option 2: Build and Start Production
```bash
npm run build
npm start
```

### Option 3: CLI (Backward Compatibility)
```bash
npm run cli        # Interactive CLI
npm run analyze    # Quick analysis
npm run optimize   # Quick optimization
```

## 🔧 Troubleshooting

### If you get module resolution errors:

1. **Check Node.js version**: Requires Node.js 18+
   ```bash
   node --version
   ```

2. **Reinstall dependencies**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Verify file structure**: Ensure all files are in correct locations as shown above

4. **Check for syntax errors**:
   ```bash
   npm run lint
   ```

### Common Issues

**"Cannot resolve module"**: 
- Verify file paths in require statements
- Check if files exist in expected locations

**"Unexpected token 'import'"**: 
- API routes should use `require()`, not `import`
- Frontend components can use `import`

**"Module not found"**: 
- Run `npm install` to ensure all dependencies are installed
- Check package.json for missing dependencies

## 📦 Dependencies Status

### Production Dependencies ✅
- next: ^14.0.0
- react: ^18.0.0  
- react-dom: ^18.0.0
- axios: ^1.6.0
- All analysis dependencies

### Development Dependencies ✅
- tailwindcss: ^3.3.5
- autoprefixer: ^10.4.16
- eslint: ^8.0.0

## 🎯 Next Steps

1. **Start development server**: `npm run dev`
2. **Test team ID input**: Enter your FPL team ID
3. **Verify team analysis**: Check squad breakdown works
4. **Test transfer suggestions**: Verify 2-transfer optimization works
5. **Check injury report**: Ensure league-wide data loads

## 🆘 If Issues Persist

1. **Check browser console** for JavaScript errors
2. **Check terminal output** for server errors
3. **Verify FPL API access** (servers may be down during maintenance)
4. **Test CLI version** to isolate web vs analysis issues

The Next.js conversion should now work correctly with all module paths resolved! 🚀

