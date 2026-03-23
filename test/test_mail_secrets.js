const fs = require('fs');
const path = require('path');
const assert = require('assert');

function testMailSecrets() {
  console.log('Testing for hardcoded secrets in mailController.js...');
  const mailControllerPath = path.resolve(__dirname, '../routes/mailController.js');
  const content = fs.readFileSync(mailControllerPath, 'utf8');

  // Verify that process.env.SMTP_PASS is used
  assert.strictEqual(
    content.includes('process.env.SMTP_PASS'),
    true,
    'The mailController.js file should use process.env.SMTP_PASS!'
  );

  console.log('Testing for hardcoded database secrets in config.json...');
  const configPath = path.resolve(__dirname, '../config/config.json');
  const configContent = fs.readFileSync(configPath, 'utf8');

  assert.strictEqual(
    configContent.includes('PLACEHOLDER_PASSWORD'),
    true,
    'The config.json file should use placeholders for the password!'
  );

  console.log('All secret tests passed successfully.');
}

testMailSecrets();
