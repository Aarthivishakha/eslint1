'use strict';

/**
 * SAST Metric: Dependency & Library Vulnerability Detection
 * Classification: Supply Chain Security
 *
 * Uses a known vulnerable lodash version (see package.json / npm audit).
 * Run: npm audit  or  node bin/nsp check
 */

const _ = require('lodash');

function mergeUserConfig(defaults, userInput) {
  // lodash prototype pollution (CVE-2019-10744) in vulnerable versions
  return _.merge(defaults, userInput);
}

function deepMerge(target, source) {
  return _.merge({}, target, source);
}

module.exports = {
  mergeUserConfig,
  deepMerge,
};
