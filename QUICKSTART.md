# FPL Optimizer - Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Configuration
```bash
npm run setup
```
The setup wizard will ask for:
- Your FPL Team ID (find it in your FPL URL: `https://fantasy.premierleague.com/entry/YOUR_TEAM_ID/`)
- Optional: Custom optimization weights

### Step 3: Run the Optimizer
```bash
npm start
```

That's it! You'll see an interactive menu with all available features.

## 📋 Alternative Setup (Manual)

If you prefer manual setup:
```bash
# Copy the example environment file
copy env.example .env

# Edit .env file and add your FPL_TEAM_ID
notepad .env
```

## 🎯 Quick Commands

Once setup is complete:

```bash
npm start                    # Full interactive menu
npm run analyze              # Quick team analysis
npm run optimize             # Quick transfer suggestions
npm test                     # Verify installation
```

## 🔍 Find Your Team ID

1. Go to [Fantasy Premier League](https://fantasy.premierleague.com)
2. Log in to your account
3. Look at the URL - it will be: `https://fantasy.premierleague.com/entry/YOUR_TEAM_ID/`
4. Copy the number after `/entry/` - that's your Team ID

## ⚡ What You'll Get

### Immediate Analysis:
- **Squad Overview**: Complete breakdown of your 15 players
- **Problem Detection**: Injured/suspended players identified
- **Performance Metrics**: Form, value, and fixture analysis for each player

### Smart Recommendations:
- **Urgent Transfers**: Critical moves for unavailable players
- **Performance Upgrades**: Better alternatives to underperforming assets
- **2-Transfer Optimization**: Best double transfer combinations with expected points impact
- **Captain Suggestions**: Top 5 captaincy options with reasoning
- **Fixture Opportunities**: Players from teams with good upcoming fixtures

### Advanced Features:
- **Injury Tracking**: Real-time availability monitoring
- **Differential Picks**: Low ownership players with high potential
- **Wildcard Teams**: Complete 15-man squad optimization
- **Value Analysis**: Points per million calculations

## 🛠️ Troubleshooting

**"Cannot find module" error:**
```bash
npm install
```

**"Team ID not found" error:**
- Double-check your team ID from the FPL URL
- Make sure you've played at least one gameweek

**"API timeout" error:**
- Check your internet connection
- FPL servers may be busy (try again in a few minutes)

**Setup wizard not working:**
```bash
# Manual setup fallback
copy env.example .env
# Edit .env file manually with your team ID
```

## 📊 Understanding the Scores

The optimizer gives each player a score from 0-10:

- **8.5-10.0**: 🌟 Must-have players
- **7.5-8.4**: ✅ Strong recommendations  
- **6.5-7.4**: 👍 Good options
- **5.5-6.4**: ⚠️ Decent but risky
- **4.0-5.4**: ❌ Avoid unless desperate
- **0-3.9**: 🚫 Major red flags

## 💡 Pro Tips

1. **Run before each gameweek** to catch late injury news
2. **Check urgent transfers first** - injured players lose value fast
3. **Don't ignore the bench** - cheap players who actually play are gold
4. **Captain form over fixtures** - consistent performers beat one-week punts
5. **Use differentials sparingly** - template exists for a reason

## 🎉 Ready to Dominate FPL!

The FPL Optimizer gives you professional-level analysis in seconds. Use it regularly and watch your rank climb!

**Need help?** Check the full documentation:
- `README.md` - Project overview
- `USAGE.md` - Comprehensive guide  
- `FEATURES.md` - Complete feature list

Happy optimizing! 🏆
