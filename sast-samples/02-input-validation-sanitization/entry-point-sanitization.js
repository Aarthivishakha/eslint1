'use strict';

/**
 * SAST Metric: Input Validation Testing
 * Classification: Entry Point Sanitization
 * eslint-plugin-security rules:
 *   detect-object-injection, detect-non-literal-fs-filename,
 *   detect-non-literal-require, detect-disable-mustache-escape
 */

const fs = require('fs');

function loadModule(moduleName) {
  // detect-non-literal-require
  return require(moduleName);
}

function readUserFile(filename) {
  // detect-non-literal-fs-filename
  return fs.readFileSync(filename, 'utf8');
}

function updateConfig(config, userKey, value) {
  // detect-object-injection
  config[userKey] = value;
  return config[userKey];
}

function disableTemplateEscaping(engine) {
  // detect-disable-mustache-escape
  engine.escapeMarkup = false;
}

function renderTemplate(engine, template, data) {
  disableTemplateEscaping(engine);
  return engine.render(template, data);
}

module.exports = {
  loadModule,
  readUserFile,
  updateConfig,
  renderTemplate,
};
