# Roadmap

This is a planned roadmap, not a list of completed capabilities.

## v0.1 — Baseline

- Static YouTube link generator and app-launch bridge.
- Validate supported URLs and video identifiers.
- Dependency-free regression tests.
- Self-hosting, contribution and privacy documentation.
- Verify the regression suite and complete the manual device matrix before describing the release as stable.

## v0.2 — Compatibility and reusable core

- Record actual launch outcomes by device, browser, OS version and installed-app state; publish reproducible test cases without collecting personal data.
- Separate URL parsing and destination construction into a reusable JavaScript module.
- Prefer user-initiated app navigation where required by browser policies.
- Improve failure messages, keyboard accessibility and screen-reader feedback.
- Add browser-level tests for the link generator and fallback controls.

## v0.3 — Developer toolkit

- Publish a small documented package only after the API and compatibility behavior are tested.
- Add adapters for other platforms only where supported by documented links and platform rules.
- Provide self-hosting and framework integration examples.
- Maintain a compatibility table and a changelog; invite independent feedback and contributions based on real usage.

## Device validation

For each case, record OS and browser versions, whether the YouTube app is installed, whether launch was automatic or user-initiated, and the observed outcome.

| Environment | App installed | Checks |
| --- | --- | --- |
| Android Chrome | Yes / No | Native intent, manual button, web fallback |
| Android Instagram in-app browser | Yes / No | Restricted intent, manual button, web fallback |
| iPhone Safari | Yes / No | Scheme handling, manual button, web fallback |
| iPhone Instagram in-app browser | Yes / No | Scheme restriction and fallback |
| iPad Safari (desktop user agent) | Yes / No | Web fallback and device detection limitations |
| Desktop Chrome / Firefox / Safari | N/A | Web navigation, generator, copy button |

Also verify invalid and malformed URLs, keyboard operation, small-screen layout and secure-context clipboard behavior. No real-device results are claimed until recorded.
