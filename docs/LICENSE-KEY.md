# License-Key Flow (for selling this kit)

This describes how *you* gate access to the kit + updates when you sell it (e.g. on Lemon Squeezy). It does not gate the buyer's runtime — their shipped app always works.

## On purchase
Lemon Squeezy issues a license key to the buyer.

## Activation (recommended pattern)
1. Buyer downloads the kit and gets a key.
2. Provide a small activation check (a `scripts/activate` prompt, or a private download portal) that validates the key against the **Lemon Squeezy License API** and unlocks private updates.
3. Cache an activation token locally so it works offline within a grace period.

## What the key gates
- Access to the private repo / update downloads.
- Optional premium add-on modules.
- **Not** the buyer's compiled app — never break what they ship.

## Update distribution
- Tag releases and record them in `CHANGELOG.md`.
- Notify licensees by email; grant repo access or portal downloads keyed to a valid license.
- Phase-2 features ship as updates (a reason for an optional update subscription).

## Test matrix before publishing
- Valid key activates.
- Invalid key rejected with a clear message.
- Offline grace period works.
- Deactivation / transfer to a new machine works.
