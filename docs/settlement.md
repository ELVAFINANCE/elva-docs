# Settlement

Confirm that a Solana payment landed and matches its receipt before you deliver.

A signed transaction isn't a payment yet. Wait until Solana finalizes it, then compare it with the receipt.

```
const { settled, checks, transfer } = checkSettlement(rpcTransaction, receipt);
```

| Check | Passes when |
| --- | --- |
| `succeeded` | The transaction ran without an error |
| `walletSignature` | The payer's Ed25519 signature is valid for these bytes |
| `balance` | The recipient's balance rose by exactly the amount |
| `receipt` | Same recipient, amount and bytes as the receipt |

## Fetch it correctly

Ask for `commitment: "finalized"` and `encoding: "base64"`. A confirmed transaction can still be rolled back in rare cases.

## Deliver once

- Make the transaction signature unique in your database.
- Mark the order as paid and record the signature in the same database transaction.
- If two requests arrive together, one of them must lose.

## If the payment never lands

A blockhash is good for about a minute. When it has expired and nothing was finalized, build a new transaction and a new receipt. Don't reuse the old one.
