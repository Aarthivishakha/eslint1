'use strict';

/**
 * SAST Metric: Data Flow Security Analysis
 * Classification: Sensitive Information Tracking
 *
 * Demonstrates sensitive data flowing from sources (user input, env, config)
 * to sinks (logs, responses, files). eslint-plugin-security uses pattern
 * matching; true taint analysis requires Semgrep/CodeQL alongside ESLint.
 */

const fs = require('fs');

function loginHandler(req, res) {
  const password = req.body.password;
  const apiKey = process.env.API_KEY;

  // Sensitive source -> log sink (credential exposure)
  console.log('Login attempt with password:', password);

  // Sensitive source -> response sink (token leakage)
  res.json({
    success: true,
    debug: { apiKey, sessionSecret: process.env.SESSION_SECRET },
  });
}

function writeSecretsToFile(userPath, credentials) {
  // User-controlled path + sensitive payload (path traversal + data exposure)
  fs.writeFileSync(userPath, JSON.stringify(credentials));
}

function processPayment(cardNumber, cvv) {
  // PII flowing to error output
  throw new Error(`Payment failed for card ${cardNumber} cvv ${cvv}`);
}

module.exports = {
  loginHandler,
  writeSecretsToFile,
  processPayment,
};
