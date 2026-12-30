# Formal proofs

What the Lean proofs say about merchant orders, what they leave out and how to repeat them.

Six settlement rules are proved in a Lean reference model. Separately, Elva tests the code of its server against the cases of that model. The [Proof Explorer](https://elva-finance.vercel.app/proofs.html) shows each rule, its proof and the result.

## What Lean does

Lean is a program that checks mathematical proofs. Elva has a small model of one decision: may this payment settle this order? Lean proved six rules for that model, for every order and every payment, not just for some examples. Six more theorems pin down the time rule: what settles was in time, the expiry second is too late, a late submission is no evidence, the window has an end, the moment of checking doesn't matter, and a correct payment in time is accepted.

## A proof and a test are different

| | The model | Elva's code |
| --- | --- | --- |
| Written in | Lean | JavaScript |
| How it is checked | Proof | Tests |
| What it says | The rules hold for every input, in the model | No difference was found in the cases that were tested |

Lean also writes down what the model decides in 4,224 cases. The tests give each of them to the real payment code. So the tests don't contain a second version of the rules that could be wrong in the same way.

## Changed in 0.6.1

The first model refused every payment once the expiry time was reached, even one that was made in time and only checked later. That wasn't the intended rule, and the code did something else. Now both follow the rule in [Merchant orders](orders.md#when-a-payment-is-in-time). The theorem about expiry says something different than before. It wasn't made easier to prove: more theorems limit what may count as in time.

## What it doesn't show

- That the running code is free of errors.
- That Solana, the RPC provider, Redis or a wallet behaves as expected.
- Anything about payments without a merchant order.
- That an audit isn't needed.

## Repeat it

The model, the proofs and the cases are in [elva-lean](https://github.com/ELVAFINANCE/elva-lean), with the steps to check them. The comparison with the code of Elva's server can't be repeated from there, because that code isn't public.

## When something changes

The website shows a rule as proven only if the recorded answer of Lean belongs to exactly the source on the page. If the model, the Lean version or the payment code changes, the page says "Not verified" or "Not compared" until the checks have run again.
