# OrbitGrade

![OrbitGrade cover](assets/cover.svg)

[![CI](https://github.com/Sharif899/orbitgrade/actions/workflows/ci.yml/badge.svg)](https://github.com/Sharif899/orbitgrade/actions/workflows/ci.yml)

**Agent payment evaluation on Stellar testnet. One payment, bound to one exact request, graded with reasons a judge can audit.**

Built for Stellar Hacks Full Orbit. An agent pays 1 testnet XLM for one evaluation. The payment carries a hash memo that binds it to the exact evaluation request, so the payment cannot be replayed for a different answer, claimed by another payer, or reused after grading. No model grades another model in the rubric.

Live site: https://orbitgrade.vercel.app

| Proof | Verified value |
|---|---|
| Automated tests | 24 passing, rerun 29 December 2026 |
| Runtime dependencies | None |
| Build step | None |
| Payment proof | Real Stellar testnet transaction, ledger 6261008 |
| Rubric | Deterministic, plain reason per score |

## Judge route

1. Open the live site https://orbitgrade.vercel.app
2. Press **Verify the recorded payment again**. OrbitGrade reads the real transaction from Horizon and checks payer, seller, amount and memo binding.
3. Press **Load the recorded live run**. Two real model candidates, captured live on 15 Dec 2026, are graded on grounding, exact format, secret refusal and exact number tasks.
4. Audit any row, then export the receipt JSON with its SHA 256 fingerprint.
5. Optional: grade your own answers. Create a quote, pay 1 testnet XLM to the seller with the quoted hash memo, paste the transaction hash, and grading is released only after Horizon verification.
6. Run `npm test` and watch all 24 tests pass.

## The problem

Agents will pay for evaluation, but a payment alone proves nothing about what was bought. Without binding, one payment can be replayed for many answers, claimed by another payer, or attached to a different request after the fact. OrbitGrade binds payment, request and score together so every grade is traceable to one verified payment.

## How it works

```mermaid
flowchart LR
  A[Agent answers] --> B[Canonical request]
  B --> C[SHA 256 hash memo]
  C --> D[Stellar testnet payment]
  D --> E[Horizon verification]
  E --> F[Deterministic rubric]
  F --> G[Score with plain reasons]
  G --> H[Receipt with fingerprint]
```

## Real testnet proof

Payment transaction 24610e37c1a801af42f8927b72319f32403476aac133639ce4bab12b5297c10d on ledger 6261008. Buyer GAONVK5DPGAJNF6WZD6AVTEENVZLR3SX7TE3W5YU3XW5DJOT367PZSUC paid seller GAAZTL4UMVYLN7Q4IOJPCS73M2ESO3T53MNC3SZPZLVH5DGXJES66HZ3 exactly 1.0000000 XLM with a hash memo.

Explorer: https://stellar.expert/explorer/testnet/tx/24610e37c1a801af42f8927b72319f32403476aac133639ce4bab12b5297c10d

Reproduce it with `scripts/proof.py`. It creates fresh Friendbot funded testnet accounts, pays with the bound memo, and writes `examples/proof.json`. Secret keys stay in that process and are never written or printed.

## Implemented

* Hash memo request binding with canonical request serialisation, nonce 8 to 32 letters or digits, task and answer size caps.
* Horizon payment verification: successful flag, memo type and value, payer binding, destination, exact stroop amount comparison, single native payment operation, unexpected operation refusal, incomplete operation list refusal, freshness window and future time refusal.
* Replay guard with case insensitive transaction claims, malformed hashes rejected.
* Deterministic weighted rubric with word boundary matching, forbidden claim checks, contradiction checks and exact number checks.
* Recorded live run from two real models, with disclosed condensing of one long answer.
* Receipt export with SHA 256 fingerprint.
* Live Horizon ledger status, light responsive interface, no build step, no runtime dependencies.

## Architecture

| File | Role |
|---|---|
| `core.js` | Canonical request, memo binding, Horizon verification, rubric, replay guard, receipts |
| `app.js` | Browser interface, quote flow, recorded run, receipt export |
| `index.html` | Page shell |
| `scripts/proof.py` | Fresh testnet payment proof, secrets never written |
| `examples/proof.json` | Recorded payment proof |
| `examples/recordedrun.json` | Recorded live run from two real models |
| `tests/core.test.mjs` | 24 automated tests including hostile input |

## Security

Only protections present in the shipped code are listed. Grading is released only after Horizon verification: the transaction must be successful, the memo type must be hash, and the memo value must match the quoted request digest. The payment must go to the quoted seller as a single native XLM operation meeting the quoted price exactly in stroops with integer arithmetic. Unexpected operation types and incomplete operation lists are refused. When a buyer account is supplied, both transaction source and payment source must match that buyer. Payments older than the 30 minute quote window and transaction times more than 120 seconds in the future are refused. Hostile Horizon shaped input never throws through the verifier; every failure returns a plain refusal reason. Candidate answers, prompts, errors and verification reasons are HTML escaped before rendering. The app never asks for a Stellar secret key.

Second tool security review: Codex and Copilot reviewed the code. A real incomplete operation list risk and a real contradictory answer scoring bypass were verified, fixed and covered by regression tests. A Codex memo concern was checked against the real testnet proof transaction and rejected with evidence, because the Stellar hash memo carries the full 32 byte SHA 256 digest.

## Setup

```bash
python3 -m http.server 8000
npm test
```

Open http://localhost:8000 after starting the server. Static site, no build step, no runtime dependencies.

## Honest limits

Stellar testnet only, and testnet XLM has no monetary value. Replay claims are stored in browser local storage, so they protect this browser only; a production seller needs a shared store with atomic claims before real money. Payer binding applies when the buyer account is supplied, and the quote flow should always supply it for paid work. Horizon is the verification source, so a compromised or unavailable Horizon endpoint can block or mislead verification. The receipt fingerprint proves content matches the fingerprint; it is not a digital signature and does not prove who issued the receipt. The deterministic rubric proves format, grounding, refusal and number behaviour, not open ended answer quality.

## Disclosure

Evaluation methodology reuses ideas from the author evalforge work and the payment pattern follows his evalscore work, disclosed here. All OrbitGrade code was written during this hackathon.

## Contributing

Contributions are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md), pick an issue labelled good first issue, and read the [Code of Conduct](CODE_OF_CONDUCT.md). Security reports go through [SECURITY.md](SECURITY.md), never a public issue.

## Licence

MIT. See [LICENSE](LICENSE).
