const config = {
  extends: "npm-package-json-lint-config-bconnorwhite",
  rules: {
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
  }
};

export = config;
