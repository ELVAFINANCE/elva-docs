# Agent payments

Let an AI agent pay in SOL without giving it the keys or the last word.

An agent can be tricked by a web page, an email or a prompt. Plan for that: let it ask for payments, and let something else decide.

## Three separate parts

| Part | May do | Must not have |
| --- | --- | --- |
| Agent | Propose a transaction | The policy or any key |
| Reviewer | Check the policy and sign a receipt | The wallet key |
| Signer | Sign when the receipt is valid | A way to skip the check |

## The signer's rule

```
export async function signForAgent(messageBytes, receipt) {
  const intent = intentFromMessage(
    messageBytes, "solana:mainnet", receipt.intent.expiresAt);
  if (!verifyReceipt(receipt, intent, REVIEWER_KEY).valid)
    throw new Error("No valid receipt for this payment.");
  return wallet.sign(messageBytes);
}
```

## Add a daily budget

A policy limits one payment. An agent can still make a thousand small ones, so count them.

```
const today = await db.sumApprovedSince(startOfDay);
if (today + BigInt(intent.amount) > DAILY_LIMIT)
  throw new Error("The daily budget is used up.");
```

## Good defaults

- List the wallets it may pay. Allow any wallet only with a very small limit.
- Use receipts of one minute.
- Fund the agent's wallet with a small amount and top it up by hand.
- Log every refusal. A sudden rise is often the first sign of trouble.

Watch a policy at work in [Agent studio](https://elva-finance.vercel.app/studio.html).
