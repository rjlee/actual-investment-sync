## [1.5.4](https://github.com/rjlee/actual-investment-sync/compare/v1.5.3...v1.5.4) (2026-12-13)


### Bug Fixes

* **ci:** bump Node.js to 26.13.0 for semantic-release 26 ([fa01dc4](https://github.com/rjlee/actual-investment-sync/commit/fa01dc4215a9e7c46841cbdfc22b5f7a61cc4619))

## [1.5.3](https://github.com/rjlee/actual-investment-sync/compare/v1.5.2...v1.5.3) (2026-11-30)


### Reverts

* Revert "ci: grant Docker build workflow cache permissions ([#223](https://github.com/rjlee/actual-investment-sync/issues/223))" ([#224](https://github.com/rjlee/actual-investment-sync/issues/224)) ([b766ef4](https://github.com/rjlee/actual-investment-sync/commit/b766ef43032c19c29b6a9076a0142444b4fb6455))

## [1.5.2](https://github.com/rjlee/actual-investment-sync/compare/v1.5.1...v1.5.2) (2026-11-30)


### Bug Fixes

* centralise gilt valuation and validate cost prices ([#222](https://github.com/rjlee/actual-investment-sync/issues/222)) ([3102b12](https://github.com/rjlee/actual-investment-sync/commit/3102b12fa57abde555f072cd4c9bba2bc7055903))

## [1.5.1](https://github.com/rjlee/actual-investment-sync/compare/v1.5.0...v1.5.1) (2026-11-30)


### Bug Fixes

* expose cost provider and price in mapping UI ([#221](https://github.com/rjlee/actual-investment-sync/issues/221)) ([7939c52](https://github.com/rjlee/actual-investment-sync/commit/7939c52f28119e2f0abcbfe41f3e9a133710f5c3))

# [1.5.0](https://github.com/rjlee/actual-investment-sync/compare/v1.4.0...v1.5.0) (2026-11-30)


### Features

* add cost provider for held-to-maturity gilts ([#219](https://github.com/rjlee/actual-investment-sync/issues/219)) ([b0c4d6e](https://github.com/rjlee/actual-investment-sync/commit/b0c4d6e8a9c3a438593e3025c4497499014f9aeb))

# [1.4.0](https://github.com/rjlee/actual-investment-sync/compare/v1.3.0...v1.4.0) (2026-03-21)


### Features

* add JSON export endpoints for positions and holdings ([bb8b197](https://github.com/rjlee/actual-investment-sync/commit/bb8b19731a67e9755e064e6aa8e1fee3352313c5))

# [1.3.0](https://github.com/rjlee/actual-investment-sync/compare/v1.2.0...v1.3.0) (2026-03-21)


### Bug Fixes

* resolve lint errors for ESLint 9 compatibility ([cfd326e](https://github.com/rjlee/actual-investment-sync/commit/cfd326e8baa2474d650b7f482ad1d2fe3d715861))


### Features

* add bearer token auth for API endpoints ([47df1fd](https://github.com/rjlee/actual-investment-sync/commit/47df1fdaa4f00c73c5ab014834f96906204f968c))

# [1.2.0](https://github.com/rjlee/actual-investment-sync/compare/v1.1.0...v1.2.0) (2026-01-09)


### Features

* add CSV exports ([4fc2b37](https://github.com/rjlee/actual-investment-sync/commit/4fc2b37f6e3adf2f1f7e8548b79073ec64b3c295))

# [1.1.0](https://github.com/rjlee/actual-investment-sync/compare/v1.0.0...v1.1.0) (2025-11-10)


### Features

* add auth-enabled compose sample ([0158c0a](https://github.com/rjlee/actual-investment-sync/commit/0158c0af9de90f644820000ddfb838439c87be81))

# 1.0.0 (2025-11-07)


### Bug Fixes

* add actual-api versioned builds ([f044963](https://github.com/rjlee/actual-investment-sync/commit/f0449632d6803e95821e1fd9ed582d2143466c2f))
* adopt new workflow ([9b70d8c](https://github.com/rjlee/actual-investment-sync/commit/9b70d8c9f6a47c3a48a08e81394749233f7a90b9))
* adopt reusable workflows; gate release on CI; nightly Docker build; add GHCR cleanup; harden Dockerfile ([0110f5f](https://github.com/rjlee/actual-investment-sync/commit/0110f5f22db0be5701bbc10b62587f3d8e1e267f))
* amend cron schedule ([cbf1c84](https://github.com/rjlee/actual-investment-sync/commit/cbf1c84b78e29a75616464b9e4fd3efc9d0e9502))
* correct service name and container name in docker-compose configuration ([dab9b68](https://github.com/rjlee/actual-investment-sync/commit/dab9b68703ea4c456e63042ee3f0efe51b8d95be))
* FIx build requirements in Dockerfile ([d8f6905](https://github.com/rjlee/actual-investment-sync/commit/d8f69053684ebea10aaab679fdb18febe9fa6be6))
* fix formatting ([f19dd5d](https://github.com/rjlee/actual-investment-sync/commit/f19dd5d2bb938e8d1e373bdcf427d8fb5438e89e))
* improved signal heandling and structured logging ([90db145](https://github.com/rjlee/actual-investment-sync/commit/90db1452eeb70f10534c7e3ccf91b9a03d6a8f03))
* **lint:** remove unused catch params ([81bc53f](https://github.com/rjlee/actual-investment-sync/commit/81bc53f393208314dfb1e201021c2309ac7ca747))
* remove leftover build job ([1a33432](https://github.com/rjlee/actual-investment-sync/commit/1a33432c06f2ec3a91a203c09fc6eb739a6af144))
* Standardised jest configuration ([9afb2bc](https://github.com/rjlee/actual-investment-sync/commit/9afb2bc429d31799a509a8dd3ebc8963597019a4))
* support actual api version specification in docker compose file ([582a6a4](https://github.com/rjlee/actual-investment-sync/commit/582a6a415b249757338310b06a58e5e27b5f0e48))
* update environment variable from ACTUAL_BUDGET_ID to ACTUAL_SYNC_ID in configuration and documentation ([5f152c5](https://github.com/rjlee/actual-investment-sync/commit/5f152c5a4e4b227f03abc1d07a7077fb8fce249d))
* Update to reflect new workflow ([5e62106](https://github.com/rjlee/actual-investment-sync/commit/5e6210659aeb3744a5db545ac13a053789d277c2))
* updating actual-api version ([16b6a2f](https://github.com/rjlee/actual-investment-sync/commit/16b6a2f25f7b44212c3513817bfce22708160ddf))
* Updating workflow ([d70b5f6](https://github.com/rjlee/actual-investment-sync/commit/d70b5f697a166944a2e6ee7146b69c8644e07eef))


### Features

* add semantic-release configuration for automated versioning and changelog updates ([4496b17](https://github.com/rjlee/actual-investment-sync/commit/4496b17b8293948388070c400775924809177725))
* enhance budget status API to include budget name and update UI feedback ([20d615c](https://github.com/rjlee/actual-investment-sync/commit/20d615c26c56507fc84ee69c1b8d9f4cb6312fbb))
* enhance project configuration and improve code readability ([08c3160](https://github.com/rjlee/actual-investment-sync/commit/08c3160bceac1e8bbb2eb8ed9c1182abf7d21fef))
* refactor getBudgetName to use API for budget retrieval and update budget-status endpoint ([7a962e7](https://github.com/rjlee/actual-investment-sync/commit/7a962e796a5848aa709ce4d08254576ec7ac772c))

## [1.2.12](https://github.com/rjlee/actual-investment-sync/compare/v1.2.11...v1.2.12) (2025-11-06)


### Bug Fixes

* improved signal heandling and structured logging ([90db145](https://github.com/rjlee/actual-investment-sync/commit/90db1452eeb70f10534c7e3ccf91b9a03d6a8f03))

## [1.2.11](https://github.com/rjlee/actual-investment-sync/compare/v1.2.10...v1.2.11) (2025-11-06)


### Bug Fixes

* Standardised jest configuration ([9afb2bc](https://github.com/rjlee/actual-investment-sync/commit/9afb2bc429d31799a509a8dd3ebc8963597019a4))

## [1.2.10](https://github.com/rjlee/actual-investment-sync/compare/v1.2.9...v1.2.10) (2025-11-05)


### Bug Fixes

* Updating workflow ([d70b5f6](https://github.com/rjlee/actual-investment-sync/commit/d70b5f697a166944a2e6ee7146b69c8644e07eef))

## [1.2.9](https://github.com/rjlee/actual-investment-sync/compare/v1.2.8...v1.2.9) (2025-11-05)


### Bug Fixes

* Update to reflect new workflow ([5e62106](https://github.com/rjlee/actual-investment-sync/commit/5e6210659aeb3744a5db545ac13a053789d277c2))

## [1.2.8](https://github.com/rjlee/actual-investment-sync/compare/v1.2.7...v1.2.8) (2025-11-05)


### Bug Fixes

* adopt new workflow ([9b70d8c](https://github.com/rjlee/actual-investment-sync/commit/9b70d8c9f6a47c3a48a08e81394749233f7a90b9))

## [1.2.7](https://github.com/rjlee/actual-investment-sync/compare/v1.2.6...v1.2.7) (2025-11-04)


### Bug Fixes

* FIx build requirements in Dockerfile ([d8f6905](https://github.com/rjlee/actual-investment-sync/commit/d8f69053684ebea10aaab679fdb18febe9fa6be6))

## [1.2.6](https://github.com/rjlee/actual-investment-sync/compare/v1.2.5...v1.2.6) (2025-11-04)


### Bug Fixes

* remove leftover build job ([1a33432](https://github.com/rjlee/actual-investment-sync/commit/1a33432c06f2ec3a91a203c09fc6eb739a6af144))

## [1.2.5](https://github.com/rjlee/actual-investment-sync/compare/v1.2.4...v1.2.5) (2025-11-04)


### Bug Fixes

* adopt reusable workflows; gate release on CI; nightly Docker build; add GHCR cleanup; harden Dockerfile ([0110f5f](https://github.com/rjlee/actual-investment-sync/commit/0110f5f22db0be5701bbc10b62587f3d8e1e267f))

## [1.2.4](https://github.com/rjlee/actual-investment-sync/compare/v1.2.3...v1.2.4) (2025-11-03)


### Bug Fixes

* amend cron schedule ([cbf1c84](https://github.com/rjlee/actual-investment-sync/commit/cbf1c84b78e29a75616464b9e4fd3efc9d0e9502))

## [1.2.3](https://github.com/rjlee/actual-investment-sync/compare/v1.2.2...v1.2.3) (2025-11-02)


### Bug Fixes

* support actual api version specification in docker compose file ([582a6a4](https://github.com/rjlee/actual-investment-sync/commit/582a6a415b249757338310b06a58e5e27b5f0e48))

## [1.2.2](https://github.com/rjlee/actual-investment-sync/compare/v1.2.1...v1.2.2) (2025-11-02)


### Bug Fixes

* add actual-api versioned builds ([f044963](https://github.com/rjlee/actual-investment-sync/commit/f0449632d6803e95821e1fd9ed582d2143466c2f))
* fix formatting ([f19dd5d](https://github.com/rjlee/actual-investment-sync/commit/f19dd5d2bb938e8d1e373bdcf427d8fb5438e89e))

## [1.2.1](https://github.com/rjlee/actual-investment-sync/compare/v1.2.0...v1.2.1) (2025-11-02)


### Bug Fixes

* updating actual-api version ([16b6a2f](https://github.com/rjlee/actual-investment-sync/commit/16b6a2f25f7b44212c3513817bfce22708160ddf))

# [1.2.0](https://github.com/rjlee/actual-investment-sync/compare/v1.1.0...v1.2.0) (2025-08-23)


### Features

* refactor getBudgetName to use API for budget retrieval and update budget-status endpoint ([7a962e7](https://github.com/rjlee/actual-investment-sync/commit/7a962e796a5848aa709ce4d08254576ec7ac772c))

# [1.1.0](https://github.com/rjlee/actual-investment-sync/compare/v1.0.2...v1.1.0) (2025-08-23)


### Features

* enhance budget status API to include budget name and update UI feedback ([20d615c](https://github.com/rjlee/actual-investment-sync/commit/20d615c26c56507fc84ee69c1b8d9f4cb6312fbb))

## [1.0.2](https://github.com/rjlee/actual-investment-sync/compare/v1.0.1...v1.0.2) (2025-06-27)


### Bug Fixes

* update environment variable from ACTUAL_BUDGET_ID to ACTUAL_SYNC_ID in configuration and documentation ([5f152c5](https://github.com/rjlee/actual-investment-sync/commit/5f152c5a4e4b227f03abc1d07a7077fb8fce249d))

## [1.0.1](https://github.com/rjlee/actual-investment-sync/compare/v1.0.0...v1.0.1) (2025-06-24)


### Bug Fixes

* correct service name and container name in docker-compose configuration ([dab9b68](https://github.com/rjlee/actual-investment-sync/commit/dab9b68703ea4c456e63042ee3f0efe51b8d95be))

# 1.0.0 (2025-06-24)


### Features

* add semantic-release configuration for automated versioning and changelog updates ([4496b17](https://github.com/rjlee/actual-investment-sync/commit/4496b17b8293948388070c400775924809177725))
* enhance project configuration and improve code readability ([08c3160](https://github.com/rjlee/actual-investment-sync/commit/08c3160bceac1e8bbb2eb8ed9c1182abf7d21fef))
