const assert = require('assert');
const fs = require('fs');
const path = require('path');

function runTest() {
  try {
    // 1. Verify config.json does not contain real secrets
    const configPath = path.join(__dirname, '../config/config.json');
    const configContent = fs.readFileSync(configPath, 'utf8');
    const config = JSON.parse(configContent);

    // Check if the old hardcoded secrets are present
    const badSecret = 'nisww#@1';
    const badUser = 'niswww';

    assert(!configContent.includes(badSecret), 'config.json should not contain the hardcoded database password.');
    assert(!configContent.includes(badUser), 'config.json should not contain the hardcoded database username.');

    ['development', 'test', 'production'].forEach(env => {
        assert(config[env].username === 'PLACEHOLDER_USERNAME', `config.json should have placeholder username for ${env}`);
        assert(config[env].password === 'PLACEHOLDER_PASSWORD', `config.json should have placeholder password for ${env}`);
        assert(config[env].database === 'PLACEHOLDER_DATABASE', `config.json should have placeholder database for ${env}`);
        assert(config[env].host === '127.0.0.1', `config.json should have localhost for ${env}`);
    });

    console.log('Passed: config.json does not contain hardcoded credentials.');

    // 2. Verify models/index.js prioritizes environment variables
    const modelsPath = path.join(__dirname, '../models/index.js');
    const modelsContent = fs.readFileSync(modelsPath, 'utf8');

    assert(modelsContent.includes('process.env.DB_DATABASE'), 'models/index.js should prioritize DB_DATABASE from environment variables.');
    assert(modelsContent.includes('process.env.DB_USERNAME'), 'models/index.js should prioritize DB_USERNAME from environment variables.');
    assert(modelsContent.includes('process.env.DB_PASSWORD'), 'models/index.js should prioritize DB_PASSWORD from environment variables.');
    assert(modelsContent.includes('process.env.DB_HOST'), 'models/index.js should prioritize DB_HOST from environment variables.');
    assert(modelsContent.includes('process.env.DB_PORT'), 'models/index.js should prioritize DB_PORT from environment variables.');

    console.log('Passed: models/index.js references environment variables correctly.');

    console.log('test_db_secrets.js passed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Test failed:', error.message);
    process.exit(1);
  }
}

runTest();
