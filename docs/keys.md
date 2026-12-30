# Keys

Create, store, publish and replace the keys that sign Elva receipts.

One 32-byte seed creates everything: the Ed25519 key, the ML-DSA-65 key and the server's sealing key.

## Create a seed

This needs only the SDK. Save it as `seed.mjs` and run `node seed.mjs` on your own computer.

```
import { generateSeed, toBase64 } from "elva-sdk";
console.log("ELVA_SEED=" + toBase64(generateSeed()));
```

Copy the line it prints into your host's environment variables. If you use an `.env` file, keep it out of Git. Create one seed for testing and another for production.

## Store it

- Keep it on the server only. Browser code and Git are both public.
- Don't send it by chat or email, not even to yourself.
- Limit who can open your hosting account. Anyone who can read the variable can sign receipts.

## Publish the public key

Your app needs the public key to verify receipts. Print `signer.publicKey` on your own server and copy it into your app's code. Check that the fingerprint matches on every machine.

```
export const ELVA_PUBLIC_KEY = {
  ed25519: "...",
  mldsa65: "...",
};
```

## Replace a seed

There is no revocation list in version 0.6.1. To replace a key, ship an app that accepts the new public key, switch the server to the new seed, then remove the old key from the app. Receipts live for minutes, so the overlap can be short. If a seed leaks, switch at once and accept that open checkouts will fail.
