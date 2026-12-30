# Quickstart

Install the Elva SDK, issue a receipt and verify it.

```
npm install github:ELVAFINANCE/elva-sdk
```

Save this as `demo.mjs` and run `node demo.mjs`. It uses made-up addresses and sends nothing.

```
import {
  buildTransferMessage, createSigner, generateSeed,
  issueReceipt, readTransfer, verifyReceipt,
} from "elva-sdk";

const SHOP = "4Nd1mBQtrMJVYVfKf2PJy9NZUZdTAsp7D4xWLs4gDB4T";
const signer = createSigner(generateSeed());

// The transaction your checkout would normally build
const messageBytes = buildTransferMessage({
  sender: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  recipient: SHOP,
  amount: 2_500_000_000n, // lamports, so 2.5 SOL
  recentBlockhash: "9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin",
});

const { recipient, asset, amount, transaction } = readTransfer(messageBytes);
const intent = {
  network: "solana:mainnet",
  recipient, asset, amount, transaction,
  expiresAt: Math.floor(Date.now() / 1000) + 300,
};
const policy = {
  networks: ["solana:mainnet"],
  maxAmount: { SOL: "5000000000" },
  recipients: [SHOP],
};

const receipt = issueReceipt(intent, policy, signer);
console.log(verifyReceipt(receipt, intent, signer.publicKey));
```

This installs the package from its GitHub repository. It isn't on npm yet.

## Keys

One 32-byte seed creates both signing keys. Create it once, keep it in your server's secret storage and never put it in browser code.

```
import { createSigner, generateSeed, toBase64, fromBase64 } from "elva-sdk";

// once, on your own machine
console.log(toBase64(generateSeed()));

// on the server
const signer = createSigner(fromBase64(process.env.ELVA_SEED));
```

Put `signer.publicKey` in your app's own code. An app that accepts a public key sent along with a receipt would also accept an attacker's key.

## Reading transactions

`readTransfer` takes the serialized transaction message and returns the payment inside it. It accepts one SOL transfer, plus compute budget instructions. It throws for anything else, including token transfers, address lookup tables and priority fees above 100,000 lamports.

For other transactions, decode them yourself, then pass `hashTransaction(messageBytes)` as the intent's `transaction`. The receipt will be bound to those bytes, but Elva won't know what they do.

## Using a wallet

Build the intent again on the customer's device, from the bytes themselves. Take only `expiresAt` from the receipt. This way the app checks what the wallet will really sign.

```
const intent = intentFromMessage(
  messageBytes, "solana:mainnet", receipt.intent.expiresAt);
if (!verifyReceipt(receipt, intent, ELVA_PUBLIC_KEY).valid)
  throw new Error("This payment doesn't match its receipt.");
```

Some wallets add a priority fee before signing, which changes the bytes. Ask the wallet to sign without sending, then review the new bytes before you send them. The [wallet guide](wallet.md) shows how.

## Sealed messages

```
import { createSealingKeys, seal, open } from "elva-sdk";

const keys = createSealingKeys();
const envelope = seal(new TextEncoder().encode("Invoice 1042"), keys.publicKey);
const text = new TextDecoder().decode(open(envelope, keys.secretKey));
```

An envelope hides its content, but not that you sent something, and it doesn't prove the sender.

## API

|  |  |
| --- | --- |
| generateSeed() | 32 random bytes |
| createSigner(seed) | A signer with `publicKey` and `sign` |
| readTransfer(message, options?) | The SOL transfer in a message. Option: `maxPriorityFee` |
| buildTransferMessage(input) | Message bytes for a plain SOL transfer |
| hashTransaction(message) | SHA-256 as hex |
| reviewIntent(intent, policy, now?) | A list of problems. Empty means approved |
| issueReceipt(intent, policy, signer, now?) | A signed receipt, or a `PolicyError` |
| verifyReceipt(receipt, intent, publicKey, now?) | `valid` and the eight `checks` |
| reviewOrder(message, order, signer, options?) | A receipt, if the message pays exactly this order |
| intentFromMessage(message, network, expiresAt) | The intent to verify a receipt against |
| checkSettlement(rpcTransaction, receipt?) | `settled`, the transfer and its checks |
| countApprovals(receipts, intent, members, now?) | How many members approved this payment |
| splitTransaction(bytes) | The signatures and the message |
| checkSignature(parts) | Whether the payer's Ed25519 signature fits the message |
| signOrder(order, receipt, signer) | A proof that ties a receipt to a shop's order |
| verifyOrder(proof, receipt, key) | Whether that proof is genuine and belongs to the receipt |
| VERSION | The version of the SDK |
| hashPolicy(policy) | The hash stored in `receipt.policy` |
| createSealingKeys(seed?) | A key pair for sealed messages |
| seal(bytes, publicKey) | An envelope |
| open(envelope, secretKey) | The original bytes, or an error |
