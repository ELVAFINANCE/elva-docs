# Sealed messages

Encrypt a message for one reader with ML-KEM-768 and X25519.

Sealing hides a message from everyone but one reader. It uses two key exchanges at once, so an attacker has to break both.

```
import { createSealingKeys, seal, open } from "elva-sdk";

const reader = createSealingKeys();
const envelope = seal(bytes, reader.publicKey);
const same = open(envelope, reader.secretKey);
```

## Why now

Someone can store encrypted data today and open it when they have a quantum computer. Data that must stay private for years should be sealed with a post-quantum key now.

## The envelope

| Field | Holds |
| --- | --- |
| `version` | Always 1 |
| `key` | The combined ML-KEM-768 and X25519 ciphertext |
| `nonce` | 24 random bytes |
| `ciphertext` | Your message, encrypted and protected against changes |

## What it doesn't do

- It doesn't prove who sent the message. Sign it separately if that matters.
- It doesn't hide the size or the time.
- If the reader's secret key leaks, old envelopes can be opened. Make new keys from time to time.

Try it in [Sealed messages](https://elva-finance.vercel.app/seal.html).
