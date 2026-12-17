# Edgeveil for AnomaPay

See exposure. Pay privately. Prove selectively.

Edgeveil is a BNB Privacy Hackathon prototype for the AnomaPay track. AnomaPay hides the middle of a payment. Edgeveil makes the public edges and trust boundaries understandable before a freelancer shields an invoice, then lets them share a signed attestation for one payment without exposing their wallet history.

## Live flow

1. Scan a public BNB Smart Chain address through a read only public RPC. Edgeveil explains public balance, address reuse, contract status, shielding edge visibility and correlation risk.
2. Build one freelancer invoice and validate an AnomaPay Pay Address format and checksum locally.
3. Compare five observer views: public observer, client, accountant, exchange at an edge and AnomaPay services.
4. Choose which invoice fields to reveal.
5. Create a locally signed attestation. Hidden fields use salted SHA 256 commitments.
6. Share a verifier link or JSON file. Tampering invalidates the ECDSA signature.

## Honest trust model

Edgeveil does not claim that a signed attestation proves shielded settlement. It proves that the disclosed fields match what the issuer signed. Stronger settlement proof needs an AnomaPay payment anchor or counterparty countersignature.

Current AnomaPay proving and transaction services receive witness data. Shielding and unshielding edges can remain public. Edgeveil surfaces those facts instead of hiding them.

## Run locally

```bash
python3 -m http.server 4173
```

Open http://localhost:4173

## Test

```bash
node --test test/*.test.js
```

## Safety

No seed phrase. No private key. No password. No funds. No account. No upload. Wallet lookup is read only and the RPC provider can see the query.
