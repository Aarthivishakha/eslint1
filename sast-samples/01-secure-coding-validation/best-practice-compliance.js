'use strict';

/**
 * SAST Metric: Secure Coding Validation
 * Classification: Best Practice Compliance
 * eslint-plugin-security rules: detect-new-buffer, detect-buffer-noassert, detect-pseudoRandomBytes
 */

const crypto = require('crypto');

function createBufferFromUserInput(userInput) {
  // detect-new-buffer: non-literal Buffer constructor
  return new Buffer(userInput);
}

function readBufferUnsafe(buf) {
  // detect-buffer-noassert: noAssert flag enabled
  return buf.readUInt32LE(0, true);
}

function generateToken() {
  // detect-pseudoRandomBytes: weak randomness for security-sensitive use
  return crypto.pseudoRandomBytes(32);
}

module.exports = {
  createBufferFromUserInput,
  readBufferUnsafe,
  generateToken,
};
