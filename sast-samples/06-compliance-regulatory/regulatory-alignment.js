'use strict';

/**
 * SAST Metric: Compliance & Security Standard Validation
 * Classification: Regulatory Alignment
 *
 * OWASP ASVS / Node.js secure coding patterns validated by eslint-plugin-security.
 * Maps to OWASP Top 10: A03 Injection, A05 Security Misconfiguration,
 * A07 Identification and Authentication Failures, A08 Software and Data Integrity.
 */

const childProcess = require('child_process');
const crypto = require('crypto');
const fs = require('fs');

function runSystemCommand(userCommand) {
  // OWASP A03 - Command Injection surface
  return childProcess.exec(userCommand);
}

function executeDynamicCode(payload) {
  // OWASP A03 - Code Injection
  eval(payload);
}

function weakSessionId() {
  // OWASP A07 - Insufficient entropy
  return crypto.pseudoRandomBytes(16).toString('hex');
}

function readConfig(path) {
  // OWASP A01 - Broken Access Control via path traversal
  return fs.readFileSync(path);
}

module.exports = {
  runSystemCommand,
  executeDynamicCode,
  weakSessionId,
  readConfig,
};
