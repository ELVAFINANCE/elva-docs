# Threat model

Which attacks Elva's checks detect, which they only make harder and which they can't stop.

Everything here assumes that your app runs the checks and refuses a payment when one fails. Elva can't stop software that skips them.

## Detected

| Attack | How |
| --- | --- |
| Address or amount changed between server and customer | The payment no longer matches the receipt |
| A second transfer hidden in the transaction | `readTransfer` refuses it |
| A fee that drains the wallet | Refused above the fee limit |
| A receipt forged with a stolen or broken Ed25519 key | The ML-DSA-65 signature is missing |
| Someone who makes up an order in a shop's name | There is no order proof, or it doesn't match the receipt |
| One payment claimed for two merchant orders | A transaction can settle only one order |
| An old receipt used again later | It has expired, and it is bound to one transaction |
| An agent talked into a large payment | The policy refuses it |

## Only made harder

| Attack | What is left |
| --- | --- |
| Stolen server seed | The thief can sign receipts, but not payments. The customer's wallet still has to approve |
| Recorded traffic opened years later | Sealed parts stay closed unless ML-KEM-768 breaks too |
| Stolen merchant key | The thief can create and cancel orders, but they always pay the shop's registered wallet |

## Not stopped

- Malicious code inside your own app. It can skip the check or show a different one.
- A customer who approves a payment to a scammer on purpose.
- A forged Solana transaction once Ed25519 is broken. That needs Solana's own upgrade.
- An owner of the server who registers a false shop. The proof is the server's word.
- An RPC provider that lies about finality or about the time of a block.
- Someone who controls the website you load. They could change the page and its public key together.
- Mistakes in Elva itself. It hasn't been audited. Six rules for merchant orders are proved for a model, see [Formal proofs](proofs.md), but not for the running code.

Found something missing here? Tell us, as described in [SECURITY.md](../SECURITY.md), before you publish it.
