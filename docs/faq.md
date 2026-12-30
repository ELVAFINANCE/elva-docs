# Questions

Short answers about Elva, quantum computers, wallets and cost.

## Can a quantum computer break Solana today?

No public machine comes close. The reason to start now is that changing payment systems takes years, and encrypted data recorded today can be opened later.

## Does Elva make my wallet quantum-safe?

No. Your wallet still signs with Ed25519. Elva protects the check before you sign. Your wallet will need Solana's own upgrade.

## Do I need a token?

No. The SDK, the server and every tool here work without one.

## Does Elva hold my money?

No. Payments go straight from the customer's wallet to yours.

## Which wallets work?

Those that support the Wallet Standard and can sign without sending. We have tested Elva Pay with Phantom.

## What does it cost?

The SDK is free under the MIT license. You pay for your own hosting, your RPC provider and, if you use the assistant, an AI provider.

## Can I use it on mainnet?

The SDK can, and Elva Pay can't. It hasn't been audited, so test on devnet first and don't rely on it alone.

## Can I use another chain?

Not yet. Receipts could describe any payment, but `readTransfer` only understands Solana.
