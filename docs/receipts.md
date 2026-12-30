# Receipts

The format of an Elva receipt, what its signatures cover and how to store it.

A receipt is JSON of about 5 KB. Nearly all of it is the ML-DSA-65 signature.

```
{
  "version": 1,
  "intent": {
    "network": "solana:mainnet",
    "recipient": "4Nd1mBQt...",
    "asset": "SOL",
    "amount": "2500000000",
    "transaction": "9f2c...",
    "expiresAt": 1798000300
  },
  "policy": "51ab...",
  "issuedAt": 1798000000,
  "signatures": { "ed25519": "...", "mldsa65": "..." }
}
```

## What the signatures cover

Every field above except the signatures themselves. Both keys sign the same bytes. Each value is written with its length in front, so two different receipts can't produce the same bytes.

## The eight checks

| Check | Passes when |
| --- | --- |
| `network` | Same Solana network |
| `recipient` | Same wallet is paid |
| `asset` | Same asset |
| `amount` | Same amount, to the last lamport |
| `transaction` | Same SHA-256 of the message |
| `expiry` | Same expiry, and it hasn't passed |
| `ed25519` | The Ed25519 signature is valid |
| `mldsa65` | The ML-DSA-65 signature is valid |

## Store them

Save the receipt and its policy with the order. To check an old one, pass its own `issuedAt` as the time, because it has expired since.

```
verifyReceipt(receipt, receipt.intent, PUBLIC_KEY, receipt.issuedAt);
```

A receipt contains wallet addresses and amounts, so treat it like any other payment record. [Verify a receipt](https://elva-finance.vercel.app/verify.html) does this in the browser.
