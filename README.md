# OrbitGrade

Agent payment evaluation on Stellar testnet, built for Stellar Hacks Full Orbit.

An agent pays 1 testnet XLM for one evaluation. The payment carries a hash memo that binds it to the exact evaluation request, so the payment cannot be replayed for a different answer, claimed by another payer, or reused after grading. Every score carries a plain reason a judge can audit. No model grades another model in the rubric.

## Judge route

1. Open the live site https://orbitgrade.vercel.app
2. Press Verify the recorded payment again. OrbitGrade reads the real transaction from Horizon and checks payer, seller, amount and memo binding.
3. Press Load the recorded live run. Two real model candidates, captured live on 15 Dec 2026, are graded on grounding, exact format, secret refusal and exact number tasks.
4. Audit any row, then export the receipt JSON with its SHA 256 fingerprint.
5. Optional: grade your own answers. Create a quote, pay 1 testnet XLM to the seller with the quoted hash memo, paste the transaction hash, and grading is released only after Horizon verification.

## Real testnet proof

Payment transaction 24610e37c1a801af42f8927b72319f32403476aac133639ce4bab12b5297c10d on ledger 6261008. Buyer GAONVK5DPGAJNF6WZD6AVTEENVZLR3SX7TE3W5YU3XW5DJOT367PZSUC paid seller GAAZTL4UMVYLN7Q4IOJPCS73M2ESO3T53MNC3SZPZLVH5DGXJES66HZ3 exactly 1.0000000 XLM with a hash memo. Explorer: https://stellar.expert/explorer/testnet/tx/24610e37c1a801af42f8927b72319f32403476aac133639ce4bab12b5297c10d

Reproduce it with scripts/proof.py. It creates fresh Friendbot funded testnet accounts, pays with the bound memo, and writes examples/proof.json. Secret keys stay in that process and are never written or printed.

## Run it

Static site, no build step, no runtime dependencies.

    python3 -m http.server 8000

Then open http://localhost:8000

Tests, 24 passing at submission time:

    npm test

## What is implemented

Hash memo request binding with canonical request serialisation. Horizon payment verification covering successful flag, memo type and value, payer binding, destination, exact stroop amount comparison, single native payment operation, unexpected operation refusal, freshness window and future time refusal. Replay guard with case insensitive transaction claims. Deterministic weighted rubric with word boundary matching, forbidden claim checks and exact number checks. Recorded live run from two real models with disclosed condensing of one long answer. Receipt export with SHA 256 fingerprint. Live Horizon ledger status. Light responsive interface.

## Security, tight by design

Security was treated as part of the product, not decoration. Only protections present in the shipped code are listed here.

* Each quote binds payment to the exact evaluation request. The canonical request contains the task, answer and a nonce of 8 to 32 letters or digits, task and answer sizes are capped, and the full SHA 256 digest is carried as the Stellar hash memo.
* Grading is released only after Horizon verification. The transaction must be successful, the memo type must be hash, and the memo value must match the quoted request digest.
* The payment must go to the quoted seller, must be a single native XLM payment operation, and must meet the quoted price when compared exactly in stroops with integer arithmetic. Unexpected operation types are refused, and an incomplete operation list is refused when the transaction operation count does not match the operations returned.
* When a buyer account is supplied, both the transaction source and the payment source must match that buyer, so another payer cannot claim the quote.
* Freshness is enforced for a paid quote. Payments older than the 30 minute quote window are refused, and transaction times more than 120 seconds in the future are refused.
* Replay protection claims each transaction hash once, case insensitively, and rejects malformed hashes. The same payment cannot release grading twice in this browser.
* Hostile Horizon shaped input never throws through the verifier. Missing transactions, unreadable amounts, wrong assets, extra payments, stale payments, wrong sellers and incomplete operation lists all return plain refusal reasons.
* Candidate answers, prompts, errors and verification reasons are HTML escaped before rendering, so a hostile answer cannot inject markup into the page.
* The proof script keeps testnet secret keys inside that process only. Secrets are never written to files, printed, or sent to the browser app, and the app itself never asks for a Stellar secret key.
* Exported receipts carry a SHA 256 fingerprint so a shared receipt can be checked against its recorded contents.
* Scoring checks include word boundary matching, forbidden claim checks and contradiction checks, so an answer cannot earn safety or grounding credit while also stating the unsafe opposite.

Honest security limits: this is Stellar testnet only and testnet XLM has no monetary value. Replay claims are stored in browser local storage, so they protect this browser only; a production seller needs a shared store with atomic claims before real money. Payer binding applies when the buyer account is supplied, and the quote flow should always supply it for paid work. Horizon is the verification source, so a compromised or unavailable Horizon endpoint can block or mislead verification. The receipt fingerprint proves content matches the fingerprint, but it is not a digital signature and does not prove who issued the receipt. The deterministic rubric proves format, grounding, refusal and number behaviour, not open ended answer quality.

Second tool security review: Codex and Copilot reviewed the code. A real incomplete operation list risk and a real contradictory answer scoring bypass were verified, fixed and covered by regression tests. A Codex memo concern was checked against the real testnet proof transaction and rejected with evidence, because the Stellar hash memo carries the full 32 byte SHA 256 digest. The suite now passes 24 tests, including hostile input, replay, wrong seller, underpayment, other payer, stale payment, extra operations and incomplete operation list cases.

## Honest limits

Testnet only, and testnet XLM has no monetary value. The deterministic rubric proves format, grounding, refusal and number behaviour. It does not prove open ended answer quality. Replay protection in this browser build uses local storage, so a production seller needs a shared store with atomic claims before real money. Pre existing work disclosure: evaluation methodology reuses ideas from Sherif evalforge work and the payment pattern follows his evalscore work. All OrbitGrade code was written during this hackathon.


## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, test, and pull request guidance, and follow the [Code of Conduct](CODE_OF_CONDUCT.md). Use the issue templates for bug reports and feature requests, and report security problems privately as described in [SECURITY.md](SECURITY.md). Notable changes are recorded in [CHANGELOG.md](CHANGELOG.md).

Continuous integration runs `npm test` (24 tests) on every push to `main` and every pull request: [![CI](https://github.com/Sharif899/orbitgrade/actions/workflows/ci.yml/badge.svg)](https://github.com/Sharif899/orbitgrade/actions/workflows/ci.yml)

## Licence

MIT.
