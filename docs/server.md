# Run your own server

Three ways to use Elva on your side, a small review server and the settings of the full one.

## Three different things

|  |  |
| --- | --- |
| The SDK | A library for your own app and server. Anyone can install it |
| A review server | Your own small server that signs receipts. It needs the SDK and the example below |
| Elva's website | The pages, the API and the tools. Its source isn't public yet, so only its owner can run it |

## Run a review server

You need Node.js 20.19 or newer. Make an empty folder and install the SDK in it.

```
npm init -y
npm install github:ELVAFINANCE/elva-sdk
```

Save this as `server.mjs`.

```
// A small review server. It needs Node.js 20.19 or newer and elva-sdk, nothing else.
import { createServer } from "node:http";
import { createSigner, fromBase64, generateSeed, reviewOrder } from "elva-sdk";

const seed = process.env.ELVA_SEED ? fromBase64(process.env.ELVA_SEED) : generateSeed();
if (!process.env.ELVA_SEED) console.log("No ELVA_SEED is set, so this key lasts only until you stop the server.");
const signer = createSigner(seed);

// Replace this with your database. The server decides the price and the wallet, never the customer.
const orders = new Map([
  ["1042", { network: "solana:devnet", recipient: "So11111111111111111111111111111111111111112", amount: "10000000" }],
]);

async function readJson(request) {
  let text = "";
  for await (const chunk of request) if ((text += chunk).length > 10_000) throw new Error("The request is too large.");
  return JSON.parse(text);
}

const server = createServer(async (request, response) => {
  const answer = (status, data) => response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(data));
  try {
    if (request.method === "GET" && request.url === "/key") return answer(200, signer.publicKey);
    if (request.method !== "POST" || request.url !== "/review") return answer(404, { error: "Not found." });
    const { orderId, message } = await readJson(request);
    const order = orders.get(orderId);
    if (!order) return answer(404, { error: "There is no such order." });
    answer(200, { receipt: reviewOrder(fromBase64(message), order, signer) });
  } catch (error) {
    answer(error.name === "PolicyError" ? 422 : 400, { error: error.message });
  }
});
server.listen(Number(process.env.PORT ?? 8787), "127.0.0.1", () => console.log(`Listening on http://localhost:${server.address().port}`));
```

Start it, then read its public key from a second window.

```
node server.mjs

curl http://localhost:8787/key
```

Without `ELVA_SEED` it makes a new key each time it starts. The [Keys](keys.md) page shows how to create a lasting one.

## Before real traffic

- Read orders from your database, so the customer can't choose the price.
- Limit requests, serve it over HTTPS and allow only your own site to call it.
- Put the public key in your app's code. Don't fetch it while the app runs.
- Get the code audited before you use it for real money.

## What a receipt from Elva's own server means

The review endpoint there signs any payment that matches the order it is given. That shows the transaction does what the sender typed. It doesn't show that a shop asked for it. A [merchant order](orders.md) does. For a checkout, look the order up in your own database, as the example above and the [checkout guide](checkout.md) do. All endpoints are listed under [HTTP API](api.md).
