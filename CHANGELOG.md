# Changelog

All notable changes to OrbitGrade are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Contributor pack: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, this changelog, issue and pull request templates, and a continuous integration workflow that runs the test suite on every push and pull request.

## [0.1.0] - 2026-12-20

### Added

- Agent payment evaluation on Stellar testnet: an agent is challenged to pay exactly 1 testnet XLM with a hash memo to the destination account, and the payment is graded against the destination, amount, and memo.
- Verification that recomputes the expected memo from the task and agent identifiers, so a payment cannot be replayed for a different agent or task, and a judge route that verifies a submission hash.
- Real testnet proof linked from the README, including the recorded transaction hash.
- Test suite of 24 tests run with `npm test`, covering payment verification, memo binding, replay protection, and output escaping.

[Unreleased]: https://github.com/Sharif899/orbitgrade/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/Sharif899/orbitgrade/releases/tag/v0.1.0
