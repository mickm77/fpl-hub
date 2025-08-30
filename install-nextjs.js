#!/usr/bin/env node

/**
 * Installation script for Next.js conversion
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Installing FPL Optimizer Next.js Web App...\n');

try {
    // Check if package.json exists
    if (!fs.existsSync('package.json')) {
        console.error('❌ package.json not found. Please run this from the project root.');
        process.exit(1);
    }

    // Install dependencies
    console.log('📦 Installing dependencies...');
    execSync('npm install', { stdio: 'inherit' });

    // Check if .env exists, if not copy from env.example
    if (!fs.existsSync('.env') && fs.existsSync('env.example')) {
        console.log('⚙️  Creating .env file...');
        fs.copyFileSync('env.example', '.env');
        console.log('✅ Created .env file from env.example');
    }

    console.log('\n🎉 Installation complete!');
    console.log('\n📋 Next steps:');
    console.log('1. Edit .env file with your FPL team ID (optional)');
    console.log('2. Run: npm run dev');
    console.log('3. Open: http://localhost:3000');
    console.log('\n🔧 Available commands:');
    console.log('  npm run dev     - Start development server');
    console.log('  npm run build   - Build for production');
    console.log('  npm run start   - Start production server');
    console.log('  npm run cli     - Use CLI version (backward compatibility)');

} catch (error) {
    console.error('❌ Installation failed:', error.message);
    process.exit(1);
}

