# Cryptography

The algorithms, sizes and key derivation used by Elva.

Elva combines one classical and one post-quantum algorithm for each job. Both have to fail before the protection does.

| Job | Classical | Post-quantum | Standard |
| --- | --- | --- | --- |
| Signing receipts | Ed25519 | ML-DSA-65 | FIPS 204 |
| Sealing messages | X25519 | ML-KEM-768 | FIPS 203 |

Messages are encrypted with XChaCha20-Poly1305. Hashes are SHA-256.

## Sizes

| Item | Ed25519 | ML-DSA-65 |
| --- | --- | --- |
| Public key | 32 bytes | 1,952 bytes |
| Signature | 64 bytes | 3,309 bytes |

## Keys from one seed

Each key comes from the seed through HKDF-SHA-256 with its own label, so knowing one key doesn't reveal another.

```
elva/signer/ed25519/v1
elva/signer/ml-dsa-65/v1
elva/seal-key/v1
```

## Domain separation

Receipts, policies and envelopes each start with their own label. ML-DSA-65 also gets `elva/receipt/v1` as its context, so a signature made for a receipt can't be passed off as something else.

## Where the code comes from

The algorithms come from the open-source noble libraries. Elva adds the formats and rules around them and doesn't invent any cryptography.
