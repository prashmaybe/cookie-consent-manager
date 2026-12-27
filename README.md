# Cookie Consent Manager

An accessible **Your Cookie Preferences** modal component for the [Boodoo Framework](https://boodooframework.com/) (`1.4.7`) registry, built purely with native Boodoo components and semantic tokens (zero custom CSS, zero runtime dependencies) with full **light and dark theme** support via `data-boodoo-theme`.

## Installation

```bash
npx create-boodoo add cookie-consent-manager
npx create-boodoo add cookie-consent-manager --stack react
npx create-boodoo add cookie-consent-manager --stack vue
npx create-boodoo add cookie-consent-manager --stack react-native
```

## Included Stacks

- `html/cookie-consent-manager.html` — Semantic HTML with Boodoo classes, ARIA attributes, and `haticons`
- `js/cookie-consent-manager.js` — Zero-dependency ES module integrating with Boodoo Modal & Collapse, `localStorage` persistence, and `boodoo:cookie-consent-save` custom event
- `react/CookieConsentManager.tsx` — Typed React component with Escape key support
- `vue/CookieConsentManager.vue` — Vue 3 `<script setup lang="ts">` component with full parity
- `react-native/CookieConsentManager.tsx` — React Native component using core primitives and `StyleSheet.create` (supports `theme="light" | "dark"`)
- `preview/index.html` — Standalone live preview with dark mode toggle and saved preferences inspector

## Usage

### HTML + JS

```html
<button type="button" class="btn btn-primary" data-boodoo-toggle="modal" data-boodoo-target="#cookie-consent-modal">
  <span>Manage Cookie Preferences</span>
</button>
<script type="module" src="./js/cookie-consent-manager.js"></script>
<script>
  document.addEventListener('boodoo:cookie-consent-save', (event) => {
    console.log('Saved cookie preferences:', event.detail);
  });
</script>
```

### React

```tsx
import { useState } from 'react';
import { CookieConsentManager } from './react/CookieConsentManager';

export function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        <span>Manage Cookies</span>
      </button>
      <CookieConsentManager
        open={open}
        onSave={(prefs) => console.log(prefs)}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
```

### Vue 3

```vue
<script setup lang="ts">
import { ref } from 'vue';
import CookieConsentManager from './vue/CookieConsentManager.vue';

const open = ref(false);
const handleSave = (prefs: Record<string, boolean>) => console.log(prefs);
</script>

<template>
  <button type="button" class="btn btn-primary" @click="open = true">
    <span>Manage Cookies</span>
  </button>
  <CookieConsentManager :open="open" @save="handleSave" @close="open = false" />
</template>
```

### React Native

```tsx
import { CookieConsentManager } from './react-native/CookieConsentManager';

<CookieConsentManager
  visible={visible}
  theme="dark"
  onSave={(prefs) => console.log(prefs)}
  onClose={() => setVisible(false)}
/>
```

## Live Preview

Open `preview/index.html` in a browser (via a local static server so ES modules load) to test opening the modal, expanding cookie categories, saving/rejecting/accepting preferences, and toggling dark mode.

## Standards & Accessibility

- Zero external runtime dependencies
- `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`, `aria-expanded`, `aria-controls`
- Semantic HTML tags wrapping all text nodes
- `haticons` for UI icons (no inline `<svg>`)
- No inline `style="..."` (Web) or `style={{ ... }}` (React Native)
