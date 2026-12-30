# Checkout guide

Accept SOL with Elva, from creating the order to delivering it.

This guide builds a checkout into your own server with the SDK. If someone runs an Elva server for you, [merchant orders](orders.md) create the order, review it and check the payment for you. Delivering it once is still your part.

## 1. Create the order on your server

Store the price in lamports and the wallet to be paid. Never accept either from the browser.

```
const order = {
  id: "1042",
  network: "solana:mainnet",
  recipient: SHOP_WALLET,
  amount: "2500000000", // 2.5 SOL
};
```

## 2. Review the transaction

The browser builds the transaction and sends you the message bytes. `reviewOrder` throws unless they pay exactly this order. Save the receipt with the order.

```
const receipt = reviewOrder(messageBytes, order, signer);
await db.orders.update(order.id, { receipt });
```

## 3. Verify, then ask for a signature

```
const intent = intentFromMessage(
  messageBytes, "solana:mainnet", receipt.intent.expiresAt);
const { valid } = verifyReceipt(receipt, intent, ELVA_PUBLIC_KEY);
if (!valid) throw new Error("This payment doesn't match the order.");
```

Continue with the [wallet guide](wallet.md) to sign and send it.

## 4. Confirm it landed, then deliver once

Ask your RPC provider for the finalized transaction. `checkSettlement` verifies the wallet's signature, the balance change and the match with the receipt.

```
const tx = await rpc("getTransaction", [signature, {
  encoding: "base64",
  commitment: "finalized",
  maxSupportedTransactionVersion: 0,
}]);
if (!tx) return "not final yet";

const { settled } = checkSettlement(tx, order.receipt);
if (settled) await db.deliverOnce(order.id, signature);
```

Make `signature` unique in your database. Otherwise one payment could be claimed for two orders. You rely on your RPC provider for finality, so use one you trust.

[Check a payment by hand](https://elva-finance.vercel.app/payment.html)
