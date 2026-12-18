Changelog
=========

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog][keepachangelog], and this project adheres to [Semantic Versioning][semver].

[v0.9.1] | 2026-12-18
---------------------

### Changed

- use types from `ts-type-lite` and bundle them

[v0.9.0] | 2026-12-08
---------------------

### Breaking

- rename functions `isNonNullable` and `isNullable` to `isNonNullish` and `isNullish`

### Fixed

- update the type predicate in `isFunction` function to match tested function type

[v0.8.1] | 2026-04-08
---------------------

### Maintenance

- use locked dependencies
- use GitHub Environment to publish

[v0.8.0] | 2026-03-07
---------------------

### Removed

- remove `isNotEquals` function

### Added

- add functions `isIntegerBetween` and `isNumberBetween`

[v0.7.0] | 2026-02-22
---------------------

### Added

- add equality functions `isEquals` and `isNotEquals`

[v0.6.0] | 2026-02-22
---------------------

### Added

- add overloaded type predicates that return `boolean` when no generics are passed

[v0.5.2] | 2026-02-13
---------------------

### Removed

- remove type predicates from `isEmptyArray`, `isEmptyRecord` and `isEmptyString`

[v0.5.1] | 2026-02-12
---------------------

### Changed

- update dev dependencies
- use tsc-leda to generate cjs and esm modules

[v0.5.0] | 2026-02-09
---------------------

### Added

- add integer functions

[v0.4.0] | 2026-01-06
---------------------

### Changed

- support cjs and esm modules

[v0.3.0] | 2026-01-05
---------------------

### Added

- add sync/async iterable functions
- add sync/async generator functions
- add promise-like function

[v0.2.0] | 2026-01-04
---------------------

### Added

- add integer functions

[v0.1.0] | 2026-01-02
---------------------

### Added

- initial release

[keepachangelog]: https://keepachangelog.com/en/2.0.0/
[semver]: https://semver.org/spec/v2.0.0.html
[unreleased]: https://github.com/zokugun/node-is-it-type/compare/v0.9.1...HEAD
[v0.9.1]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.9.1
[v0.9.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.9.0
[v0.8.1]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.8.1
[v0.8.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.8.0
[v0.7.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.7.0
[v0.6.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.6.0
[v0.5.2]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.5.2
[v0.5.1]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.5.1
[v0.5.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.5.0
[v0.4.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.4.0
[v0.3.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.3.0
[v0.2.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.2.0
[v0.1.0]: https://github.com/zokugun/node-is-it-type/releases/tag/v0.1.0
