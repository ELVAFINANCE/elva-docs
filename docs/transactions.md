# Reading transactions

What readTransfer accepts, what it refuses and how to handle other transactions.

`readTransfer` takes the serialized message of a transaction and returns the one SOL transfer inside it.

```
const t = readTransfer(messageBytes);
// t.sender, t.recipient, t.amount, t.priorityFee, t.transaction
```

## What it accepts

- Legacy and version 0 messages with one signer
- One System Program transfer
- Compute unit limit and compute unit price instructions

## What it refuses

| Found | Why |
| --- | --- |
| Version 1 transactions, live since September 2026 | Elva doesn't read this format yet |
| A second transfer | Drainers hide one behind the payment you expect |
| Any other program | Elva can't say what it does |
| Address lookup tables | They hide accounts outside the message |
| A priority fee above 100,000 lamports | A fee can empty a wallet too |
| Extra or missing bytes | The message isn't what it seems |
| Lengths in a longer form than needed | They would be a second way to write the same payment |
| An account listed twice, or named but not listed | Solana refuses it too |

## Allow a higher fee

```
readTransfer(messageBytes, { maxPriorityFee: 500_000n });
```

Without a compute unit limit, Elva assumes the highest one Solana allows. The real fee may be lower.

## Tokens and other programs

Not supported yet. You can decode such a transaction yourself and pass `hashTransaction(messageBytes)` as the intent's `transaction`. The receipt is then bound to those bytes, but the meaning is your responsibility.

[Transaction check](https://www.elva.finance/inspect.html) reads more than `readTransfer`. It explains the steps of token and other common programs, and of swaps through Jupiter, in plain words, so that you can see what you would sign. It never leads to a receipt.
