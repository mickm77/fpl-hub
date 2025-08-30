# FPL Team Optimizer

A comprehensive Fantasy Premier League team optimization algorithm that analyzes your current squad, upcoming fixtures, historical data, and player injuries to provide intelligent transfer suggestions.

## Features

- 📊 **Squad Analysis**: Detailed analysis of your current team performance
- 🔮 **Fixture Analysis**: Evaluates upcoming fixtures based on team strength and historical data
- 🏥 **Injury Tracking**: Monitors player availability and injury status
- 💰 **Value Analysis**: Considers player prices and value for money
- 🎯 **Smart Transfer System**: Intelligent recommendations including optimal 2-transfer combinations
- 🎯 **2-Transfer Optimization**: Finds the most impactful double transfers considering fixtures and expected points
- 👑 **Captaincy Recommendations**: Data-driven captain selection
- 📈 **Expected Points**: Calculates projected points for upcoming gameweeks

## Setup

1. Clone this repository
2. Install dependencies: `npm install`
3. Run the setup wizard: `npm run setup`
   - Or manually: copy `env.example` to `.env` and add your FPL team ID
4. Run the optimizer: `npm start`

## Configuration

Update your `.env` file with:
- Your FPL team ID (found in your FPL URL)
- Your FPL login credentials
- Custom optimization weights (optional)

## Usage

```bash
# Run full optimization
npm start

# Analyze current squad only
npm run analyze

# Get transfer recommendations
npm run optimize
```

## How It Works

The algorithm considers multiple factors:
- **Form**: Recent player performance and consistency
- **Fixtures**: Upcoming match difficulty and historical team performance
- **Value**: Price changes and points per million
- **Availability**: Injuries, suspensions, and rotation risk
- **Ownership**: Template players vs differential picks
