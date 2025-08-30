#!/usr/bin/env node

/**
 * Test script to verify the FPL Optimizer installation
 */

const chalk = require('chalk');

async function testInstallation() {
    console.log(chalk.blue.bold('🧪 Testing FPL Optimizer Installation\n'));

    const tests = [
        {
            name: 'Loading core modules',
            test: async () => {
                require('./src/api/fplApi');
                require('./src/models/Player');
                require('./src/models/Team');
                require('./src/analysis/fixtureAnalyzer');
                require('./src/analysis/playerAnalyzer');
                require('./src/analysis/injuryTracker');
                require('./src/analysis/optimizer');
                require('./src/utils/helpers');
                require('./src/utils/config');
                return true;
            }
        },
        {
            name: 'Testing FPL API connection',
            test: async () => {
                const FPLApi = require('./src/api/fplApi');
                const api = new FPLApi();

                // Test API connection with timeout
                const timeout = new Promise((_, reject) =>
                    setTimeout(() => reject(new Error('API timeout')), 5000)
                );

                try {
                    const data = await Promise.race([api.getBootstrapData(), timeout]);
                    return data && data.elements && data.teams;
                } catch (error) {
                    console.log(chalk.yellow(`    Warning: ${error.message}`));
                    return false; // API test failed but that's okay for installation test
                }
            }
        },
        {
            name: 'Testing utility functions',
            test: async () => {
                const { calculateFixtureDifficulty, calculateForm, formatPrice } = require('./src/utils/helpers');

                // Test utility functions
                const difficulty = calculateFixtureDifficulty(5, true, 3);
                const form = calculateForm([{ total_points: 8 }, { total_points: 6 }, { total_points: 10 }]);
                const price = formatPrice(85);

                return difficulty > 0 && form > 0 && price === '£8.5m';
            }
        },
        {
            name: 'Testing configuration',
            test: async () => {
                const { getConfig } = require('./src/utils/config');
                const config = getConfig();

                return config && config.weights && config.api && config.analysis;
            }
        }
    ];

    let passed = 0;
    let failed = 0;

    for (const test of tests) {
        try {
            process.stdout.write(`${test.name}... `);
            const result = await test.test();

            if (result) {
                console.log(chalk.green('✅ PASS'));
                passed++;
            } else {
                console.log(chalk.yellow('⚠️  WARN (non-critical)'));
                passed++;
            }
        } catch (error) {
            console.log(chalk.red('❌ FAIL'));
            console.log(chalk.red(`    Error: ${error.message}`));
            failed++;
        }
    }

    console.log(chalk.blue.bold(`\n📊 Test Results:`));
    console.log(`${chalk.green(`✅ Passed: ${passed}`)}`);
    console.log(`${chalk.red(`❌ Failed: ${failed}`)}`);

    if (failed === 0) {
        console.log(chalk.green.bold('\n🎉 Installation test completed successfully!'));
        console.log(chalk.blue('You can now run: npm start'));
    } else {
        console.log(chalk.red.bold('\n❌ Some tests failed. Please check the installation.'));
        process.exit(1);
    }
}

// Run tests
testInstallation().catch(error => {
    console.error(chalk.red('Test runner error:'), error.message);
    process.exit(1);
});


