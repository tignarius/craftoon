# Craftoon App Store preparation

Updated 2026-12-10 (America/Vancouver). Latest status: see "Approval and release" at the end.

## Current release identity

- Bundle identifier: `com.squareplayer.craftoon` (unchanged).
- App version: **1.0** (unchanged); iOS build number: **2**.
- Minimum deployment target: 15.1; iPad-only device family.
- Non-consumable Pro product: `com.craftoon.pro.unlock`, App Store Connect ID `6839401070`.
- Build 1 was previously uploaded by the owner for TestFlight. That archive remains unchanged.

## Purchase verification

The owner confirmed on the iPad 7th generation that the real Apple sandbox displayed CAD 4.99, completed a one-time purchase, unlocked Pro, retained Pro after relaunch, and restored without error. These are physical-device owner confirmations, not production purchase tests.

Before availability recovered, the device reported payments allowed but no product returned by StoreKit. The product ID, price, localization, signing team, explicit App ID and enabled In-App Purchase capability were checked. Paid Apps Agreement, banking and tax forms were Active. Availability recovered after account/configuration work and a later retry; the exact server-side cause or timing cannot be established from the recorded evidence.

The app now distinguishes a missing product, a StoreKit lookup error and device payment restrictions. Retry reissues an unsuccessful product lookup. The latest lookup result is stored only in the app's local Caches directory for diagnostics; no receipts/account identifiers are intentionally recorded or transmitted. No local entitlement override was added: verified StoreKit transactions remain the authority for Pro access.

Not newly confirmed in this physical-device session: cancellation, refund/revocation and offer-code redemption. Prior native tests are historical evidence, not a claim of a new full native run.

## Store materials and settings

- Support: https://tignarius.github.io/craftoon/
- Privacy: https://tignarius.github.io/craftoon/privacy.html
- Final 9 marketing screenshots: `screencapture/app-store/ipad-13-en-CA-v3/`.
- Purchase review screenshot: `screencapture/app-store/iap-review/craftoon-pro-review-ipad-1536x2048.jpg` (1536 × 2048, 72 dpi, opaque JPEG). Original `IMG_0598.PNG` is unchanged.
- App download is intended to be free; Pro is a one-time CAD 4.99 purchase.
- Owner confirmed the pricing/availability checks after being advised to exclude China mainland, disable untested Mac/Vision Pro availability, and keep Public distribution. Not every final toggle was independently re-read.
- App Privacy and policy link were completed by the owner. DSA was last observed In Review; Part XX was Active.
- Promotional IAP image and offer codes are optional and not configured in this work.

## Build 2 preparation checks

- Complete JavaScript suite: **19 suites / 366 tests passed**.
- TypeScript `tsc --noEmit`: passed.
- Source Info.plist and Xcode project plist validation: passed.
- Hermes copy script shell syntax: passed.
- `git diff --check`: passed before the release version update; repeat before commit.
- App source sets `ITSAppUsesNonExemptEncryption` to false.

Build 2 Archive, actual archived app/Hermes UUID matching, Hermes DWARF and app signature validation, and App Store Connect upload succeeded. Xcode Organizer shows 1.0 (2) Uploaded to Apple. App Store Connect processing completed, and Build 2 was selected and saved on version 1.0. See [BUILD_2_VALIDATION.md](BUILD_2_VALIDATION.md) for exact evidence. Processing and review approval are separate from upload success.

## Authorization and remaining handoff

On 2026-11-27 the owner authorized commit/push, Build 2, final validation, Archive/upload and attaching Craftoon Pro to the app version. Final App Review submission and public release are not authorized by this handoff.

The iOS draft now contains **iOS App 1.0 — 1.0 (2)** and **Craftoon Pro** together, with **Items Ready to Submit (2)** and **Submit for Review** enabled. The product screenshot and notes are saved. Manual release remains selected. **Final submission and public release have not been performed.** The only remaining action in this flow is owner approval for the final submission.

Historical preparation checkpoints and detailed older device/native checks remain available in Git history. Device artwork backups remain local under ignored `release/device-backups/`; they must not be committed or uploaded.

## Build 3 (2026-12-07)

- Build 2 was rejected under Guideline 5.6. A clarification request was sent on 2026-12-01; no reply yet.
- Build 3 removes the Release diagnostic utilities and the in-app activation code entry.
- 363 Jest tests and TypeScript checks passed; a Release archive (1.0 (3)) was created.
- The owner confirmed drawing and saving work on an iPad (A16) with a development-signed build 3.
- Not yet uploaded or resubmitted. The IAP review screenshot in App Store Connect still shows the build 2 menu.

## Build 3 resubmission (2026-12-10)

- No reply to the 2026-12-01 clarification request had been received.
- Build 3 was uploaded, selected on version 1.0, and resubmitted by the owner together with Craftoon Pro. The owner confirmed completion; the screen captured just before resubmitting showed both items (app 1.0 (3) and Craftoon Pro) as Ready for Review.
- Review notes describe the build 3 changes. The IAP review screenshot could not be edited and still shows the build 2 menu; a sentence explaining this was added to the notes.
- Support email changed to squareplayer.support@gmail.com and the support and privacy pages were republished.
- Awaiting the review result. If approved, release is manual (as last recorded). Offer codes are to be created after approval.

## Approval and release

- App 1.0 (3) and Craftoon Pro were both approved (owner's App Store Connect screenshot: Review Completed, both Approved).
- The owner then pressed **Release This Version**. Public App Store availability has not yet been verified.
- Next: confirm the store listing and CAD 4.99 price, then create and test one Pro offer code.
