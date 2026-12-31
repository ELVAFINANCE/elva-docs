# Elva documentation

<p><img src="img/start.webp" alt="What do you want to do? Take payments, connect a wallet, give an agent money, or check the claims." width="100%"></p>

Guides for [Elva](https://github.com/ELVAFINANCE/elva-sdk): post-quantum payment receipts for Solana apps.

> **Developer preview.** Elva hasn't been audited. The hosted server sends payments on Solana devnet only.

| I want to | Start with | Then |
| --- | --- | --- |
| Take payments | [Checkout](docs/checkout.md) | [Merchant orders](docs/orders.md), [Settlement](docs/settlement.md) |
| Connect a wallet | [Wallets](docs/wallet.md) | [React](docs/react.md), [Transactions](docs/transactions.md) |
| Give an agent money | [Agents](docs/agents.md) | [Policies](docs/policies.md), [Team approvals](docs/teams.md) |
| Check the claims | [Threat model](docs/threats.md) | [Cryptography](docs/crypto.md), [Limits](docs/limits.md), [Proofs](docs/proofs.md) |

To see it work first, open [Elva Pay](https://www.elva.finance/wallet.html) with a wallet on devnet:

<p><a href="https://www.elva.finance/wallet.html"><img src="img/pay.webp" alt="Elva Pay on Elva’s website. Send SOL with a receipt, on devnet only." width="100%"></a></p>

## Guides

### Start

- [Quickstart](docs/quickstart.md): Install the Elva SDK, issue a receipt and verify it.
- [Core ideas](docs/concepts.md): The four parts of Elva: the intent, the policy, the receipt and the eight checks.
- [Keys](docs/keys.md): Create, store, publish and replace the keys that sign Elva receipts.
- [Questions](docs/faq.md): Short answers about Elva, quantum computers, wallets and cost.

### Build

- [Checkout guide](docs/checkout.md): Accept SOL with Elva, from creating the order to delivering it.
- [Merchant orders](docs/orders.md): Let a registered shop create an order on the server, and follow it until it is paid.
- [React guide](docs/react.md): Use the useReceipt hook to enable a pay button only when all eight checks pass.
- [Wallet guide](docs/wallet.md): Connect a Solana wallet, sign a reviewed transaction and handle priority fees.
- [Reading transactions](docs/transactions.md): What readTransfer accepts, what it refuses and how to handle other transactions.
- [Policies](docs/policies.md): Write spending rules for Elva and see how each one is enforced.
- [Receipts](docs/receipts.md): The format of an Elva receipt, what its signatures cover and how to store it.
- [Settlement](docs/settlement.md): Confirm that a Solana payment landed and matches its receipt before you deliver.
- [Sealed messages](docs/sealing.md): Encrypt a message for one reader with ML-KEM-768 and X25519.
- [Team approvals](docs/teams.md): Require several people to sign the same payment before your wallet pays.
- [Agent payments](docs/agents.md): Let an AI agent pay in SOL without giving it the keys or the last word.

### Run

- [Run your own server](docs/server.md): Three ways to use Elva on your side, a small review server and the settings of the full one.
- [HTTP API](docs/api.md): Every endpoint of the Elva server, with parameters, limits and answers.
- [Errors](docs/errors.md): What Elva's error messages mean and what to do about them.

### Trust

- [Threat model](docs/threats.md): Which attacks Elva's checks detect, which they only make harder and which they can't stop.
- [Cryptography](docs/crypto.md): The algorithms, sizes and key derivation used by Elva.
- [Limits](docs/limits.md): What Elva can't do yet, and what to know before using it.
- [Formal proofs](docs/proofs.md): What the Lean proofs say about merchant orders and about reading a transaction, what they leave out and how to repeat them.

## About these files

They are made from the guides on Elva's website. Links to tools such as Elva Pay lead there.

To check the links after a change, with Node.js 20 or newer:

```
node scripts/check.mjs
```

Found a mistake? Open an issue or a pull request. Report security problems as described in [SECURITY.md](SECURITY.md).

MIT license.
