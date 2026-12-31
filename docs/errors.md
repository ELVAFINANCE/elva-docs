# Errors

What Elva's error messages mean and what to do about them.

## From the SDK

| Message starts with | What to do |
| --- | --- |
| The transaction holds more than one transfer | Don't sign. Find out who added the second one |
| The transaction calls a program Elva can't read | It isn't a plain SOL transfer. Elva can't vouch for it |
| The priority fee can reach | Lower the fee, or raise `maxPriorityFee` on purpose |
| Address lookup tables are not supported | Build the transaction without them |
| The recipient isn't on the allowed list | Add the wallet to the policy if you trust it |
| The amount is above the limit of | Raise the limit, or refuse the payment |
| The payment has expired | Make a new receipt |
| This envelope can't be opened | It was changed, or sealed for another key |

## From the server

| Status | Meaning |
| --- | --- |
| 400 | Something in the request is missing or malformed |
| 401 | The merchant key or the assistant's access code is missing or wrong |
| 403 | The request came from a page on another website |
| 404 | No finalized transaction with this signature yet, or no such order for this shop |
| 405 | The endpoint doesn't accept this method |
| 409 | The same request was sent before, the transaction is older than about a minute, or the order is paid, on its way, cancelled or expired |
| 413 | The request is too large |
| 415 | The header `content-type: application/json` is missing |
| 422 | The payment was understood and refused |
| 429 | Too many requests. The header `retry-after` says how long to wait |
| 502, 504 | Solana, the AI provider or the hardware provider didn't answer |
| 503 | A setting is missing, a feature is switched off or paused, the order store didn't answer, or Solana's RPC provider is busy |

## A receipt that fails

Look at `checks`. One failed field means the payment changed. Both signatures failing means the receipt was edited, or you use the wrong public key. Only `mldsa65` failing means the Ed25519 signature is right and the other one isn't. That can be a damaged receipt, or someone who can use the Ed25519 key. Refuse it and look into it.
