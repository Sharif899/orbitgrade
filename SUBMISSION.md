# OrbitGrade submission checklist

Hackathon: Stellar Hacks Full Orbit on DoraHacks. Official page https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail
Deadline: Tue 29 Dec 2026 20:00 UTC, which is 21:00 WAT.
Prize pool: $10,000 in XLM to the top ten. First $3,000, second $2,000, third $1,250, fourth $1,000, fifth $750, sixth to tenth $400 each.
Judging: working product 30, innovation 25, market fit 25, code quality 20. Only work during the hackathon is scored.
Requirements: open source public repository with clear README and run instructions, something that runs on Stellar testnet or mainnet with contract IDs or transaction hashes judges can verify, clear run instructions.

States: built locally yes. Joined parent browser step. Deployed yes https://orbitgrade.vercel.app . Demo video made locally, upload parent browser step. Submitted parent browser step. Verified live parent browser step.

## Form description

OrbitGrade is agent payment evaluation on Stellar. An agent pays 1 testnet XLM for one evaluation, and the payment hash memo binds that payment to the exact request, so it cannot be replayed for a different answer, claimed by another payer, or reused after grading. OrbitGrade verifies the payment on Horizon, checking the successful flag, memo type and value, payer, destination, exact stroop amount, single native payment operation and freshness, then releases a deterministic weighted grade where every point carries a plain auditable reason. Judges can verify the recorded real testnet payment on ledger 6261008 in one click, load a recorded live run from two real model candidates captured during the hackathon, audit every row, export a fingerprinted receipt, or pay for their own evaluation from the quote flow. Honest limits: testnet only, deterministic rubric rather than open ended quality judging, and browser local replay storage that a production seller would replace with a shared atomic store. Evaluation methodology reuses ideas from earlier evalforge work, disclosed here, and all OrbitGrade code is new.

Security, tight by design: the SHA 256 hash memo binds payment to the exact task, answer and nonce; grading releases only after Horizon checks success, memo type and value, seller destination, single native payment, quoted price in exact stroops, unexpected operations, incomplete operation lists, 30 minute freshness and future time refusal; payer binding applies when the buyer account is supplied; transaction hashes are claimed once case insensitively against replay; hostile input returns plain refusals instead of throwing; answers are HTML escaped; secret keys stay inside the proof process and are never written or printed; receipts carry a SHA 256 fingerprint. Honest limits: testnet only, replay storage is browser local so production needs a shared atomic store, Horizon is the verification source, and the fingerprint is integrity evidence rather than a signature. Codex and Copilot security findings were verified and fixed, and 24 tests pass.

## Demo script, live footage with cursor

Open the live site. Show the Horizon ledger status. Press Verify the recorded payment again and read the verified result. Open the explorer link and show sender, receiver, amount and memo. Return, press Load the recorded live run, scroll the two candidate tables, point at the safety row where one candidate loses points honestly. Export the receipt. Close on the honest limits card. Full voice to the end, verify playback with sound before upload, check accepted video hosts on the DoraHacks form before uploading.
