# FPL Optimizer - Usage Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure your team:**
   ```bash
   # Copy the example environment file
   copy env.example .env
   
   # Edit .env and add your FPL team ID
   # Find your team ID in your FPL URL: https://fantasy.premierleague.com/entry/YOUR_TEAM_ID/
   ```

3. **Run the optimizer:**
   ```bash
   npm start
   ```

## Features Overview

### 🏠 Analyze My Team
- Complete squad analysis
- Performance metrics for each player
- Identification of problematic players (injured/suspended)
- Squad composition and formation analysis
- Value analysis and team worth

### 🔄 Transfer Suggestions
- **Urgent Transfers**: Injured/suspended players that must be transferred
- **Recommended Transfers**: Underperforming players with better alternatives
- **Opportunistic Transfers**: Fixture-based moves for better returns
- **2-Transfer Optimization**: Optimal double transfer combinations for maximum points impact
- Cost analysis and budget considerations with transfer cost calculations

### 👑 Captain Recommendations
- Data-driven captain selection based on:
  - Current form and consistency
  - Fixture difficulty
  - Historical performance
  - Position-specific factors
- Top 5 captain options with reasoning

### 🏥 Injury Report
- Real-time injury tracking
- Severity assessment (Minor/Moderate/Severe)
- Expected return dates
- Transfer recommendations for each injured player
- Suspension tracking

### 📊 Player Analysis
- **Top Players by Position**: Best performers in each position
- **Differential Picks**: Low ownership players with high potential
- **Budget Options**: Best value players under specified price
- **Captain Analysis**: Best captaincy options across all teams
- **Player Comparison**: Side-by-side comparison of any two players

### 📅 Fixture Analysis
- Upcoming fixture difficulty for all teams
- Teams with best/worst upcoming fixtures
- Double gameweek identification
- Attack and defense potential analysis

### 🃏 Wildcard Team Generator
- Optimal 15-man squad within budget
- Multiple formation options
- Expected points calculation
- Captain recommendations

## Command Line Options

### Interactive Mode (Recommended)
```bash
npm start
```
Full interactive menu with all features.

### Quick Analysis
```bash
npm run analyze [TEAM_ID]
# or
node src/analyzer.js [TEAM_ID]
```
Quick team analysis without full menu.

### Quick Optimization
```bash
npm run optimize [TEAM_ID]
# or
node src/optimizer.js [TEAM_ID]
```
Quick transfer and captain suggestions.

## Configuration Options

Edit `.env` file to customize:

```bash
# Your FPL team ID (required)
FPL_TEAM_ID=123456

# Optimization weights (optional, should sum to 1.0)
FORM_WEIGHT=0.3      # Recent performance importance
FIXTURE_WEIGHT=0.4   # Upcoming fixtures importance
VALUE_WEIGHT=0.2     # Points per million importance
INJURY_WEIGHT=0.1    # Availability importance

# API settings (optional)
REQUEST_DELAY=1000   # Delay between API calls (ms)
MAX_RETRIES=3        # Max API retry attempts
```

## Understanding the Scores

### Overall Score (0-10)
Composite score combining all factors:
- **8.5-10**: Must-have players
- **7.5-8.4**: Strong picks
- **6.5-7.4**: Good options
- **5.5-6.4**: Decent picks
- **4.0-5.4**: Risky picks
- **2.0-3.9**: Poor options
- **0-1.9**: Avoid

### Form Score (0-10)
Based on recent performance:
- Recent points per game
- Consistency over last 5 games
- ICT index (Influence, Creativity, Threat)

### Fixture Score (0-10)
Based on upcoming matches:
- Average fixture difficulty
- Home/away considerations
- Team attacking/defensive strength
- Double gameweeks

### Availability Score (0-10)
Based on playing likelihood:
- Injury status
- Suspension status
- Chance of playing percentages
- Minutes played consistency

### Value Score (0-10)
Based on points per million:
- Total points relative to price
- Recent form consideration
- Price change trends

## Tips for Best Results

### 1. Regular Monitoring
- Run analysis before each gameweek
- Check injury report frequently
- Monitor fixture changes

### 2. Transfer Strategy
- Always address urgent transfers first (injured/suspended)
- Consider fixture runs for medium-term planning
- Don't chase last week's points

### 3. Captain Selection
- Prioritize form over fixtures for captaincy
- Consider opponent's defensive strength
- Home advantage matters

### 4. Budget Management
- Don't leave too much money in the bank
- Balance premium players with budget options
- Consider price rise potential

### 5. Differential Strategy
- Use differential picks sparingly
- Ensure differentials have good fixtures
- Monitor ownership changes

## Troubleshooting

### Common Issues

**"Error fetching bootstrap data"**
- Check internet connection
- FPL servers may be down (try again later)
- Rate limiting (increase REQUEST_DELAY in .env)

**"Team ID not found"**
- Verify your team ID is correct
- Check FPL URL: `https://fantasy.premierleague.com/entry/YOUR_TEAM_ID/`

**"No transfer suggestions"**
- Your team may already be well optimized
- Try adjusting optimization weights in .env
- Check if you have budget available

### Getting Help

1. Check this usage guide
2. Review the README.md file
3. Ensure your .env configuration is correct
4. Try running with a different team ID to test

## Advanced Usage

### Custom Analysis Weights
Modify weights in `.env` to prioritize different factors:

```bash
# Prioritize fixtures over form
FORM_WEIGHT=0.2
FIXTURE_WEIGHT=0.5
VALUE_WEIGHT=0.2
INJURY_WEIGHT=0.1

# Value-focused approach
FORM_WEIGHT=0.25
FIXTURE_WEIGHT=0.25
VALUE_WEIGHT=0.4
INJURY_WEIGHT=0.1
```

### Batch Analysis
You can analyze multiple teams by running the scripts with different team IDs:

```bash
node src/analyzer.js 123456
node src/analyzer.js 789012
node src/analyzer.js 345678
```

This comprehensive FPL optimization tool provides data-driven insights to improve your Fantasy Premier League performance. Use it regularly and combine the insights with your football knowledge for the best results!
