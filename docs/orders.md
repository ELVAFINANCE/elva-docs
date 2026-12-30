# Merchant orders

Let a registered shop create an order on the server, and follow it until it is paid.

Elva can check a payment in two ways. They prove different things.

| | General review | Merchant order |
| --- | --- | --- |
| Who sets the price and wallet | Whoever sends the request | The shop, on the server |
| Endpoint | `POST /api/review` | `POST /api/orders`, then `POST /api/checkout` |
| What the customer gets | A receipt | A receipt and an order proof |
| What it shows | The transaction pays what was typed | A registered shop created this order, and the transaction pays it |

A receipt without an order proof says nothing about a shop.

## What the proof rests on

The owner of the server registers each shop with a name, a wallet and a secret key. The server signs the proof with the same two keys as the receipt. So you trust the server to know its shops. The proof isn't a signature by the shop itself, and it doesn't check that a company exists.

## 1. Create an order

Call this from your shop's server. Never put the key in a web page. `$ELVA_SERVER` is the address of the Elva server that registered you.

```
curl $ELVA_SERVER/api/orders \
  -H "authorization: Bearer $ELVA_MERCHANT_KEY" \
  -H "content-type: application/json" \
  -H "idempotency-key: invoice-1042" \
  -d '{"amount":"10000000","reference":"1042","description":"Two coffees"}'
```

The answer holds `order.id`. The wallet comes from your registration, so a request that names a `recipient` is refused.

| Field | Value |
| --- | --- |
| `amount` | Lamports, as text |
| `expiresIn` | 60 to 86400 seconds. 900 if you leave it out |
| `reference` | Your own number, up to 100 characters. Only you can read it |
| `description` | Up to 140 characters. The customer sees it |

Use one `idempotency-key` per purchase. If the answer gets lost, send the same request again and you get the same order. Keys are remembered for two days.

## 2. Send the customer to it

Open `wallet.html?order=ORDER_ID` on the Elva server. [Elva Pay](https://elva-finance.vercel.app/wallet.html) loads the order and locks the amount and the wallet. Anyone with the link can see the order, so don't put private details in the description.

## 3. Wait for paid

Ask for the order until its state is `paid`, then deliver once for that `id`.

```
curl "$ELVA_SERVER/api/orders?id=ORDER_ID" \
  -H "authorization: Bearer $ELVA_MERCHANT_KEY"
```

| State | Meaning |
| --- | --- |
| `created` | Nobody has reviewed a payment yet |
| `reviewed` | At least one receipt was signed. Nothing is paid |
| `submitted` | One signed transaction is reserved and was sent. Nothing is final |
| `paid` | Solana finalized the exact payment. Deliver |
| `cancelled` | You closed it |
| `expired` | Its time ran out before a payment |
| `late_payment` | Money arrived too late, or after you cancelled. Refund or deliver, that is your decision |

A failed or lost transaction puts a `submitted` order back to `reviewed`. The list `failures` says why.

Add `&receipt=1` to get the receipt, the proof and the public key of a payment that arrived. Keep a copy with your own records.

## When a payment is in time

An order ends when its expiry second begins. `expiresAt` is that second, in Unix time.

| Case | State |
| --- | --- |
| Paid before expiry, checked at any time | `paid` |
| Elva accepted the signed transaction before expiry, and it was paid less than 180 seconds after that | `paid` |
| Paid in the expiry second or later, and not covered by such a submission | `late_payment` |
| The order was cancelled | Never `paid` |
| Time | Where it comes from |
| Expiry, `expiresAt` | Elva's server, when you create the order |
| Payment, `settlement.paidAt` | The block time of the finalized transaction. Solana's validators estimate it, so it can be a few seconds off. If there is none, Elva uses the moment when it saw the final payment |
| Submission, `settlement.submittedAt` | Elva's server, after it checked the wallet's signature and before it sent the transaction. `null` if the payment didn't go through Elva |

Times from a browser or a shop are never used. An order can go from `late_payment` to `paid` if a payment that was in time is reported afterwards. The late one then moves to `surplus`.

## 4. Cancel

```
curl -X DELETE "$ELVA_SERVER/api/orders?id=ORDER_ID" \
  -H "authorization: Bearer $ELVA_MERCHANT_KEY"
```

An order that is on its way can't be cancelled, because the payment may still arrive.

## Paying twice

- The server reserves an order for one signed transaction before it sends anything.
- One transaction settles one order, even if two orders look the same.
- A customer who signs elsewhere can still send a second payment on Solana. It never counts, and you find it in `surplus`. Elva can't send it back.

## Check a proof yourself

```
import { verifyOrder, verifyReceipt } from "elva-sdk";

const genuine = verifyReceipt(receipt, intent, ELVA_PUBLIC_KEY).valid
  && verifyOrder(proof, receipt, ELVA_PUBLIC_KEY).valid;
```

## Before you use it

Merchant orders work on devnet only and stay off until the owner registers a shop and connects a shared store. See [Your own server](server.md).
