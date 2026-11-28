# Product-wide

Rules that apply to more than one feature.

## Requirements

- P1 Users must sign in before using any part of the app; every request to the backend is authenticated. \[org default\] Applies to: all.
- P2 Notes are kept in memory only, with no database; they are lost when the backend service restarts. Applies to: all.
- P3 A member never sees another member's notes. Applies to: F1.

## Decisions

- Sign-in is single sign-on through Thunder, the platform identity provider. \[org default\]
- The product is one web app and one backend service.