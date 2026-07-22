'use strict';

/**
 * SAST Metric: Authentication & Authorization Weakness Detection
 * Classification: Access Control Verification
 * eslint-plugin-security rules:
 *   detect-no-csrf-before-method-override, detect-possible-timing-attacks
 */

const express = require('express');

function createInsecureApp() {
  const app = express();

  // detect-no-csrf-before-method-override
  express.csrf();
  express.methodOverride();

  return app;
}

function verifyPassword(password, storedHash) {
  // detect-possible-timing-attacks: identifier must be named "password"
  if (password === storedHash) {
    return true;
  }
  return false;
}

function checkPassword(input, password) {
  // detect-possible-timing-attacks (right side)
  if (input === password) {
    return true;
  }
  return false;
}

module.exports = {
  createInsecureApp,
  verifyPassword,
  checkPassword,
};
