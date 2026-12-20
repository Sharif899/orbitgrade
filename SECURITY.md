# Security Policy

## Supported versions

OrbitGrade is a testnet-only evaluation tool. Security fixes are applied to the latest code on the `main` branch; older snapshots and forks are not supported.

| Version | Supported |
| --- | --- |
| `main` (latest) | Yes |
| Older snapshots | No |

## Reporting a vulnerability

Please do not open a public issue for a security problem, and never include secret keys, tokens, or other credentials in a report.

Instead, report it privately to the maintainer:

- Use GitHub's private vulnerability reporting for this repository if it is available under the **Security** tab, or
- Contact @Sharif899 through GitHub and ask for a private channel, without sharing exploit details publicly.

Please include:

- A description of the issue and its impact (for example, a payment check that can be bypassed, memo binding or replay protection that can be defeated, or unescaped output).
- Steps to reproduce, using Stellar testnet only.
- Any relevant transaction hashes or screenshots, with secrets removed.

You can expect an acknowledgement within a few days. Once a fix is ready, it will be merged to `main` and credited to the reporter unless anonymity is requested.

## Safety notes

- OrbitGrade never asks for or stores secret keys. If any page or fork asks for one, do not enter it.
- Payment requests are issued against Stellar testnet. Do not send real funds.
- Always verify the receiving address, amount, and memo in your wallet before signing any transaction.
