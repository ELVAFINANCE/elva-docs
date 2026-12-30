# Team approvals

Require several people to sign the same payment before your wallet pays.

Each member signs a receipt for the same payment. Your server counts how many different members did.

```
const approvals = countApprovals(receipts, intent, TEAM_PUBLIC_KEYS);
if (approvals >= 2) await wallet.sign(transaction);
```

## Set it up

- Each member creates a seed on their own device and shares only the public key.
- The server keeps the list of public keys and the number needed.
- Someone proposes a payment. Members read the transaction themselves with `readTransfer`, then sign.

## What counts

Two receipts from one member count once. A receipt for another amount, wallet or transaction doesn't count. Neither does an expired one.

## Pass approvals along

The practice page exports the payment, the public keys and the receipts as one file, and loads it again. The file never holds a private key. Whoever loads it checks every receipt again.

## Changing the team

Remove a member by removing their public key. Approvals they already gave stop counting at once.

## Who enforces it

Your software does, not Solana. If someone controls the server and the wallet key, they can skip the count. For large amounts, use a Solana multisig program as well. [Practise with a team](https://elva-finance.vercel.app/team.html).
