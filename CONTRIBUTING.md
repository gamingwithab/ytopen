# Contributing

NativeHop is a small, dependency-free project. Useful contributions include reproducible browser compatibility reports, fixes to link parsing, accessibility improvements, tests and clear deployment documentation.

1. Open an issue describing the problem, steps to reproduce and expected behavior. For device reports include OS/browser versions and app-installed state, not personal identifiers.
2. Fork the repository and create a focused branch.
3. Make the smallest change that resolves the issue. Keep destinations constrained to explicitly supported hosts and validated identifiers.
4. Run `node --test` with Node.js 22 or 24. For device-dependent behavior, add a manual test result or explain why it cannot be verified.
5. Open a pull request with a concise description, relevant tests and limitations.

Do not add tracking, arbitrary redirect destinations, credentials, proprietary assets, or unsupported claims about app launch and advertising. Do not submit automated or trivial pull requests solely to inflate contribution counts. Contributions are licensed under the project's MIT license; submit only material you have the right to license.

For sensitive security issues, use GitHub's private vulnerability reporting if enabled. Do not post credentials or personal data in a public issue.
