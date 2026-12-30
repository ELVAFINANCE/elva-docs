# Core ideas

The four parts of Elva: the intent, the policy, the receipt and the eight checks.

Elva sits between "someone wants to pay" and "the wallet signs". Four words cover almost everything in these docs.

## Intent

What a payment is supposed to do: network, recipient, asset, amount, transaction hash and expiry. You build it from the transaction bytes, never from what a page claims.

## Policy

Your rules. Which networks, how much per payment, and which wallets may be paid. See [Policies](policies.md).

## Receipt

A signed statement that this exact intent passed this exact policy. It carries two signatures, Ed25519 and ML-DSA-65. See [Receipts](receipts.md).

## The eight checks

Whoever is about to sign compares the receipt with the payment in front of them. Six checks compare the payment and two check the signatures. If one fails, your app has to keep the wallet closed.

```
transaction bytes  ->  intent  ->  policy  ->  receipt  ->  eight checks  ->  wallet
```

## Who does what

| Part | Runs on | Holds a secret |
| --- | --- | --- |
| Policy and signing | Your server | Yes, the seed |
| Eight checks | The customer's device | No |
| Payment signature | The customer's wallet | Yes, the wallet key |
| Settlement check | Your server | No |
