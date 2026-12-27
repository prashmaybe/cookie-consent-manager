# Cookie Consent Manager

An accessible **Your Cookie Preferences** modal component for the [Boodoo Framework](https://boodooframework.com/) (`1.4.7`) registry, built purely with native Boodoo components and utility classes (zero custom CSS, zero runtime dependencies) with full **light and dark theme** support via `data-boodoo-theme`.

## Boodoo Components Used

- `.modal`, `.modal-dialog`, `.modal-dialog-centered`, `.modal-content`, `.modal-header`, `.modal-title`, `.modal-body`, `.modal-footer`
- `.btn`, `.btn-primary`, `.btn-outline-secondary`, `.btn-link`, `.btn-close`
- `.form-check`, `.form-switch`, `.form-check-input`, `.form-check-label`
- `.collapse` (via `data-boodoo-toggle="collapse"`)
- `.list-group`, `.list-group-item`
- Boodoo utilities: `.d-flex`, `.justify-content-between`, `.align-items-start`, `.flex-wrap`, `.gap-0.5`, `.gap-1`, `.fs-*`, `.fw-*`, `.text-muted`, `.border-top`, `.border-bottom`

## Structure

```text
cookie-consent-manager/
├── registry.json
├── README.md
├── html/
│   └── cookie-consent-manager.html
├── js/
│   └── cookie-consent-manager.js
├── react/
│   └── CookieConsentManager.tsx
└── react-native/
    └── CookieConsentManager.tsx
```
