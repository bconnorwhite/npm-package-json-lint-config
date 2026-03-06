const test = require("node:test");
const assert = require("node:assert/strict");

const config = require("../build/index.js");

test("exports npm-package-json-lint rules", () => {
  assert.equal(typeof config, "object");
  assert.equal(typeof config.rules, "object");
  assert.ok(Array.isArray(config.rules["prefer-property-order"]));
  assert.equal(config.rules["require-private"], "error");
  assert.deepEqual(config.rules["valid-values-private"], ["error", [true]]);
  assert.equal(config.rules["no-file-dependencies"], "error");
  assert.equal(config.rules["no-git-dependencies"], "error");
  assert.equal(config.rules["no-archive-dependencies"], "error");
  assert.equal(config.rules["prefer-scripts"][0], "error");
  assert.equal(config.rules["description-format"][0], "error");
  assert.equal(config.rules["prefer-no-optionalDependencies"], "off");
});

test("exports an oss config that extends the default config", () => {
  const ossConfig = require("../build/oss.js");

  assert.equal(typeof ossConfig, "object");
  assert.equal(ossConfig.extends, "npm-package-json-lint-config-bconnorwhite");
  assert.deepEqual(ossConfig.rules, {
    "require-author": "error",
    "require-bugs": "error",
    "require-description": "error",
    "require-files": "error",
    "require-homepage": "error",
    "require-keywords": "error",
    "require-license": "error",
    "require-main": "error",
    "require-private": "error",
    "require-repository": "error",
    "require-scripts": "error",
    "require-types": "error",
    "valid-values-author": ["error", ["Connor White"]],
    "valid-values-private": ["error", [false]],
    "prefer-scripts": ["error", ["lint", "test", "build", "release", "prepack"]]
  });
});
