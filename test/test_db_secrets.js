const assert = require('assert');
const path = require('path');
const configPath = path.resolve(__dirname, '../config/config.json');

try {
  const config = require(configPath);

  ['development', 'test', 'production'].forEach(env => {
    const envConfig = config[env];
    assert.ok(envConfig, `Config for ${env} environment should exist`);

    // Check if hardcoded secrets are removed and placeholders are used
    assert.strictEqual(envConfig.username, 'PLACEHOLDER_USERNAME', `Username for ${env} should be PLACEHOLDER_USERNAME`);
    assert.strictEqual(envConfig.password, 'PLACEHOLDER_PASSWORD', `Password for ${env} should be PLACEHOLDER_PASSWORD`);
    assert.strictEqual(envConfig.database, 'PLACEHOLDER_DATABASE', `Database for ${env} should be PLACEHOLDER_DATABASE`);
    assert.strictEqual(envConfig.host, 'PLACEHOLDER_HOST', `Host for ${env} should be PLACEHOLDER_HOST`);
  });

  console.log('Test passed: Hardcoded database secrets have been replaced with placeholders in config/config.json.');
  process.exit(0);

} catch (error) {
  console.error('Test failed:', error.message);
  process.exit(1);
}
