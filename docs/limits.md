# Limits

What Elva can't do yet, and what to know before using it.

- Version 0.9.0 hasn't been audited. Don't rely on it alone for real money.
- Only SOL transfers in legacy and version 0 transactions can be read. Solana's version 1 format, live since September 2026, is refused, and so are tokens such as USDC.
- Solana transactions are still signed with Ed25519. Elva protects the decision to pay.
- The check runs inside your app. Code that controls your app can skip it.
- A general receipt doesn't show that a shop asked for the payment. Only a [merchant order](orders.md) does, and it rests on the server knowing its shops.
- Elva can't refund. A second or late payment for an order is recorded for the shop, and nothing more.
- A receipt can be shown more than once until it expires. Credit each order once.
- The server runs on ordinary hosting, without sealed hardware.
- Checks on Elva's website run in code from that website. For an independent check, install the SDK and use a public key you have pinned.
- Team approvals and agent policies are enforced by your own software, not by Solana.
- The owner approves each entry of the [Service directory](https://www.elva.finance/docs-services.html). That checks who controls the wallet and the website, not whether the service is good.
- The Assistant and Compare models are switched off unless the owner of the server adds an AI provider and a spending limit.
- There is no list of revoked keys. See [Keys](keys.md) for how to replace one.
- The public API limits requests per connection. Unless the owner connects a shared store, each copy of the server counts for itself, so the real limit is looser. See [HTTP API](api.md).
- [Elva Pay](https://www.elva.finance/wallet.html) and merchant orders work on devnet only.
