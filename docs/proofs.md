# Formal proofs

What the Lean proofs say about merchant orders and about reading a transaction, what they leave out and how to repeat them.

Six settlement rules are proved in a Lean reference model. Separately, Elva tests the code of its server against the cases of that model. The [Proof Explorer](https://www.elva.finance/proofs.html) shows each rule, its proof and the result.

## What Lean does

Lean is a program that checks mathematical proofs. Elva has a small model of one decision: may this payment settle this order? Lean proved six rules for that model, for every order and every payment, not just for some examples. Six more theorems pin down the time rule: what settles was in time, the expiry second is too late, a late submission is no evidence, the window has an end, the moment of checking doesn't matter, and a correct payment in time is accepted.

## A proof and a test are different

| | The model | Elva's code |
| --- | --- | --- |
| Written in | Lean | JavaScript |
| How it is checked | Proof | Tests |
| What it says | The rules hold for every input, in the model | No difference was found in the cases that were tested |

Lean also writes down what the model decides in 4,224 cases. The tests give each of them to the real payment code. So the tests don't contain a second version of the rules that could be wrong in the same way.

## Reading a transaction

A second model describes how the SDK reads a transaction. Eight theorems about it are proved, and the SDK read all 6,994 test messages as the model does. They say that no byte is left out, that a payment can be written in one way only, that exactly one step moves money, that the amount and the wallets come from the bytes, and that the priority fee has a limit. One more theorem says that every plain payment is accepted.

The model is stricter than the SDK was before 0.7.1. That version accepted some malformed messages, such as one with a length in a longer form than needed. As far as we know Solana refuses such a transaction, so nobody could be paid with it, but it shouldn't have got a receipt. The proof that no byte is left out isn't possible for such a reader. The SDK now follows the model.

## Any transaction

A third model describes how Transaction check splits any transaction. Six theorems about it are proved, and the page split all 4,460 test messages as the model does. They say that every byte is shown, and shown once, that no step is missing, that a step can't name an account that isn't listed, and that whatever fits the format is read. The model covers legacy messages, version 0 with lookup tables, and version 1. It says what the bytes are. What a step means in plain words is tested, not proved.

## Changed in 0.6.1

The first model refused every payment once the expiry time was reached, even one that was made in time and only checked later. That wasn't the intended rule, and the code did something else. Now both follow the rule in [Merchant orders](orders.md#when-a-payment-is-in-time). The theorem about expiry says something different than before. It wasn't made easier to prove: more theorems limit what may count as in time.

## What it doesn't show

- That the running code is free of errors.
- That Solana, the RPC provider, Redis or a wallet behaves as expected.
- Anything about the settlement of payments without a merchant order.
- That an audit isn't needed.

## Repeat it

The models, the proofs and the cases are in [elva-lean](https://github.com/ELVAFINANCE/elva-lean), with the steps to check them. The comparison with the code of Elva's server can't be repeated from there, because that code isn't public.

## When something changes

The website shows a rule as proven only if the recorded answer of Lean belongs to exactly the source on the page. If the model, the Lean version or the payment code changes, the page says "Not verified" or "Not compared" until the checks have run again.
