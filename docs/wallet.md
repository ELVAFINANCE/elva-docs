# Wallet guide

Connect a Solana wallet, sign a reviewed transaction and handle priority fees.

## Find installed wallets

Wallets announce themselves through browser events. Elva Pay does this in one small file, `js/wallets.js`.

```
import { watchWallets, connect } from "./wallets.js";

watchWallets((wallets) => showButtons(wallets));
const wallet = await connect(chosen);
```

## Sign without sending

Ask for `solana:signTransaction`. With sign and send in one step you can't look at the final bytes first.

```
// one empty signature, then the message
const unsigned = Uint8Array.from([1, ...new Uint8Array(64), ...message]);
const signed = await wallet.sign(unsigned, "solana:devnet");
```

## Check what came back

Many wallets add a priority fee. That changes the bytes, so the first receipt no longer fits. Review the new message before you send it.

```
const { message: final } = splitTransaction(signed);
if (hashTransaction(final) !== hashTransaction(message)) {
  // throws if anything but the priority fee changed
  receipt = await review(final, order);
}
```

`readTransfer` refuses priority fees above 100,000 lamports unless you raise `maxPriorityFee`.

## See it working

[Elva Pay](https://elva-finance.vercel.app/wallet.html) does all of this on devnet, and has a practice wallet if you haven't installed one.
