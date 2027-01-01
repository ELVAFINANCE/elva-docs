# HTTP API

Every endpoint of the Elva server, with parameters, limits and answers.

Endpoints answer in JSON. When something goes wrong, the body is `{ "error": "..." }` and the status is 400 or higher. POST requests need the header `content-type: application/json`.

Requests from pages on other websites are refused with status 403. Call the API from your own server, or run your own copy.

## Limits

| Endpoints | Requests per connection |
| --- | --- |
| `status`, `payment`, `blockhash`, `account`, `activity`, reading an order and the model list | 60 a minute together |
| `review`, and `checkout` with a transaction | 20 a minute |
| Creating or cancelling an order | 60 a minute, and 10 wrong keys in ten minutes |
| `send` | 10 a minute |
| `confidential` with a model | 6 a minute |
| `chat` | 10 a minute and 100 a day, plus spending limits for the whole server |
| `services` | 5 listings a day |

Above a limit, the status is 429 and the header `retry-after` says how many seconds to wait. This public server can change its limits at any time and promises no uptime.

## GET /api/status

The state of each part, and the public review and sealing keys. The server may reuse an answer for three seconds. `paused` lists the parts the owner has stopped. With `?health` the answer is status 503 while a part that is switched on doesn't work.

```
curl https://www.elva.finance/api/status
```

## POST /api/review

Send `{ envelope }`, up to 20 KB. The envelope is sealed for the server's `sealingKey` and holds:

```
{
  "message": "<transaction message, base64>",
  "order": { "network": "solana:devnet", "recipient": "...", "amount": "10000000" }
}
```

The answer is `{ receipt }`, or status 422 with the list of `problems`. The receipt says that the transaction pays exactly this order. It doesn't say that a shop asked for it. For that, use a [merchant order](orders.md).

## POST, GET and DELETE /api/orders

Creates, reads and cancels a merchant's order. `GET` with `receipt=1` and the shop's key also answers the receipt of its payment. Creating and cancelling need the shop's key. See [Merchant orders](orders.md).

## POST /api/checkout

Send `{ envelope }` holding `{ orderId, message }` to review a transaction for a stored order. The price and wallet come from the server, not from the request. The answer is `{ receipt, proof, order }`.

Send `{ orderId, signature }` after paying. The server looks the payment up on Solana and answers `{ order }` with its new state.

## GET /api/payment

| Parameter | Value |
| --- | --- |
| `network` | `solana:mainnet` or `solana:devnet` |
| `signature` | A transaction signature |
| `newest` | Optional. `1` also answers version 1 transactions, which the SDK doesn't read |

Answers `{ transaction }` for `checkSettlement`, or 404 while it isn't finalized.

## GET /api/blockhash

Needs `network`. Answers the latest confirmed blockhash.

## POST /api/send

Send `{ transaction, receipt }`: the signed transaction in base64, and the receipt this server issued for it. The server checks the receipt, its expiry and the wallet's signature, then sends to devnet. Mainnet isn't available. Sending the same transaction again answers the same signature and can't pay twice. A transaction that was reviewed for a merchant order reserves that order first, and the answer then also holds `orderId`.

Add `"simulate": true` to try a reviewed transaction on devnet without a signature. Nothing is sent. The answer is `{ simulation: { ok, reason } }`. It counts toward the limit of `review`.

## GET /api/account

Needs `network`, plus `address`, `mint` or both. Answers SOL and token balances and the supply. With `tables` instead, a list of up to 20 lookup tables with commas between them, it answers `{ tables }`: the addresses in each table that could be opened. With `accounts`, a list of up to 40 addresses, it answers `{ accounts }`: `mint` and `owner` of each token account, and `decimals` of each token. Anything else is left out.

## GET /api/activity

Needs `network` and `address`. Answers the eight latest finalized transactions.

## GET /api/confidential

Without parameters, lists the provider's models. With `model`, checks that model's hardware now. This can take several seconds.

## POST /api/services

Send `{ listing }`, signed and confirmed by its wallet, as the [Service directory](https://www.elva.finance/services.html#new) page makes it. It waits for the site owner and isn't published. Off without a shared store.

## POST /api/chat

Switched off unless the owner adds an AI provider. Send `{ envelope }` holding a new random `id`, `code`, `model`, `messages` and `replyKey`. Each `id` works once. The answer is an envelope sealed for `replyKey`.
