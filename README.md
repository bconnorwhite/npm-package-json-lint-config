<!--BEGIN HEADER-->
<div id="top" align="center">
  <h1>npm-package-json-lint-config-bconnorwhite</h1>
  <a href="https://npmjs.com/package/npm-package-json-lint-config-bconnorwhite">
    <img alt="npm" src="https://img.shields.io/npm/v/npm-package-json-lint-config-bconnorwhite.svg">
  </a>
  <a href="https://github.com/bconnorwhite/npm-package-json-lint-config">
    <img alt="typescript" src="https://img.shields.io/github/languages/top/bconnorwhite/npm-package-json-lint-config.svg">
  </a>
</div>

<br />

<blockquote align="center">Shared npm-package-json-lint configuration.</blockquote>

---
<!--END HEADER-->

<!-- BEGIN INSTALLATION -->
## Installation

<details open>
  <summary>
    <a href="https://www.npmjs.com/package/npm-package-json-lint-config-bconnorwhite">
      <img src="https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white" alt="NPM" />
    </a>
  </summary>

```sh
npm install npm-package-json-lint-config-bconnorwhite
```

</details>

<details>
  <summary>
    <a href="https://yarnpkg.com/package/npm-package-json-lint-config-bconnorwhite">
      <img src="https://img.shields.io/badge/yarn-2C8EBB?logo=yarn&logoColor=white" alt="Yarn" />
    </a>
  </summary>

```sh
yarn add npm-package-json-lint-config-bconnorwhite
```

</details>

<details>
  <summary>
    <img src="https://img.shields.io/badge/pnpm-F69220?logo=pnpm&logoColor=white" alt="PNPM" />
  </summary>

```sh
pnpm add npm-package-json-lint-config-bconnorwhite
```

</details>

<details>
  <summary>
    <img src="https://img.shields.io/badge/bun-EE81C3?logo=bun&logoColor=white" alt="Bun" />
  </summary>

```sh
bun add npm-package-json-lint-config-bconnorwhite
```

</details>
<!-- END INSTALLATION -->

## Usage

```json
{
  "npmpackagejsonlint": {
    "extends": "npm-package-json-lint-config-bconnorwhite"
  }
}
```

The package also exposes an OSS-oriented variant that extends the default config:

```json
{
  "npmpackagejsonlint": {
    "extends": "npm-package-json-lint-config-bconnorwhite/oss"
  }
}
```

The default export is the base preset for private packages. The `oss` preset adds public-package requirements including `author`, `homepage`, and `bugs`.

```js
const config = require("npm-package-json-lint-config-bconnorwhite");
const ossConfig = require("npm-package-json-lint-config-bconnorwhite/oss");
```

<!--BEGIN FOOTER-->
<h2>Peer Dependencies</h2>

- [npm-package-json-lint](https://www.npmjs.com/package/npm-package-json-lint): Configurable linter for package.json files.

<h2 id="license">License <a href="https://opensource.org/licenses/MIT"><img align="right" alt="license" src="https://img.shields.io/npm/l/npm-package-json-lint-config-bconnorwhite.svg"></a></h2>

[MIT](https://opensource.org/licenses/MIT) - _MIT License_
<!--END FOOTER-->
