# Changelog

All notable changes to OrbitGrade are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Contributor pack: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, this changelog, issue and pull request templates, and a continuous integration workflow that runs the test suite on every push and pull request.

## [0.1.0] - 2026-12-20

### Added

- Six graded tasks covering the four Stellar Agent Payments tracks: paid API access, a multi-turn shopping agent, a paid MCP tool server, and an agent payments explorer.
- Three modes of use: a self-grader for agents, a request-and-verify flow for operators, and a shareable operator leaderboard.
- Stellar testnet payment verification bound to the task, receiving address, amount, and memo, with replay protection and output escaping.
- Test suite of 24 tests covering payment verification, memo binding, replay protection, and output escaping, run with `npm test`.
- Recorded proof of a live testnet run, linked from the README.

[Unreleased]: https://github.com/Sharif899/orbitgrade/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/Sharif899/orbitgrade/releases/tag/v0.1.0
