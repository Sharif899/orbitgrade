# Contributing to OrbitGrade

Thank you for helping improve OrbitGrade, an agent payment evaluation tool for Stellar testnet. Contributions of all sizes are welcome, from documentation fixes to new tests.

## Before you start

- Read the [README](README.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
- Search existing issues before opening a new one.
- For a large change, open an issue first so the approach can be agreed before you invest time in code.
- Never commit secret keys, tokens, or other credentials. OrbitGrade is testnet-only; do not use real funds.

## Local setup

OrbitGrade is a static site with no build step and no runtime dependencies. You need Node.js for the tests and Python 3 to serve the site locally.

```bash
git clone https://github.com/Sharif899/orbitgrade.git
cd orbitgrade
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Running the tests

```bash
npm test
```

The suite (24 tests at the time of writing) must pass before you open a pull request. Continuous integration runs the same command on every push and pull request. Please add or update tests for any behaviour you change, especially around payment verification, memo binding, replay protection, and output escaping.

## Making a change

1. Fork the repository and create a branch from `main`, for example `fix/memo-check` or `docs/readme-clarity`.
2. Keep each pull request focused on one change.
3. Match the existing code style: plain JavaScript, no new runtime dependencies without prior discussion.
4. Update the README or [CHANGELOG](CHANGELOG.md) when your change affects users.
5. Run `npm test` and confirm it passes.

## Pull requests

Use the pull request template, describe what changed and why, link any related issue, and note how you tested the change. A maintainer will review and may ask for changes; please keep discussion kind and constructive.

## Reporting bugs and requesting features

Use the issue templates. Include steps to reproduce, what you expected, what actually happened, and your browser and operating system. For security problems, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## Licence

By contributing, you agree that your contributions will be licensed under the MIT Licence, as in [LICENSE](LICENSE).
