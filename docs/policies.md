# Policies

Write spending rules for Elva and see how each one is enforced.

A policy is a plain object. Anything it doesn't allow is refused.

```
const policy = {
  networks: ["solana:mainnet"],
  maxAmount: { SOL: "5000000000" },
  recipients: [SHOP_WALLET],
  maxLifetime: 300,
};
```

| Rule | Meaning | If you leave it out |
| --- | --- | --- |
| `networks` | Networks you accept | Required |
| `maxAmount` | Most per payment, per asset, in lamports | Required. An asset not listed is refused |
| `recipients` | Wallets that may be paid | Any wallet is allowed |
| `maxLifetime` | Longest a receipt may live, in seconds | 600 |

## Review without signing

`reviewIntent` returns every problem at once, so you can show them all.

```
const problems = reviewIntent(intent, policy);
// [{ field: "amount", message: "The amount is above the limit of 5000000000." }]
```

## Exact prices

For a checkout you want one exact amount, not a limit. `reviewOrder` builds that policy for you and also refuses payments that are too small.

## Prove which rules applied

Each receipt holds `hashPolicy(policy)`. Save the policy next to the receipt, and anyone can later confirm which rules were in force.

## What a policy can't do

It judges one payment at a time. Daily totals, business hours or a second opinion need your own code around it. [Agent studio](https://elva-finance.vercel.app/studio.html) lets you try rules before you use them.
