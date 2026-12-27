/**
 * Cookie Consent Manager — Integrates with native Boodoo Modal & Collapse components.
 */
export class CookieConsentManager {
  constructor(element, options = {}) {
    this.element = element;
    this.storageKey = options.storageKey || 'boodoo_cookie_preferences';
    this.onClick = this._handleClick.bind(this);

    this.element.addEventListener('click', this.onClick);
    this._restorePreferences();
  }

  getPreferences() {
    const inputs = this.element.querySelectorAll('.form-check-input');
    const prefs = {};
    inputs.forEach((input) => {
      if (input.name) {
        prefs[input.name] = input.disabled ? true : input.checked;
      }
    });
    return prefs;
  }

  setAll(enabled) {
    const inputs = this.element.querySelectorAll('.form-check-input');
    inputs.forEach((input) => {
      if (!input.disabled) {
        input.checked = enabled;
      }
    });
  }

  savePreferences() {
    const prefs = this.getPreferences();
    try {
      window.localStorage.setItem(this.storageKey, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors in restricted contexts
    }
    this.element.dispatchEvent(
      new CustomEvent('boodoo:cookie-consent-save', {
        bubbles: true,
        detail: prefs,
      })
    );
    this._hideModal();
    return prefs;
  }

  _hideModal() {
    const boodooGlobal = window.boodoo;
    if (boodooGlobal?.Modal) {
      const instance =
        boodooGlobal.Modal.getInstance?.(this.element) || new boodooGlobal.Modal(this.element);
      instance.hide();
      return;
    }
    this.element.classList.remove('show');
    this.element.setAttribute('aria-hidden', 'true');
  }

  _restorePreferences() {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw) return;
      const saved = JSON.parse(raw);
      const inputs = this.element.querySelectorAll('.form-check-input');
      inputs.forEach((input) => {
        if (!input.disabled && input.name && typeof saved[input.name] === 'boolean') {
          input.checked = saved[input.name];
        }
      });
    } catch {
      // Ignore malformed storage
    }
  }

  _handleClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const toggleBtn = target.closest('[data-ccm-toggle]');
    if (toggleBtn) {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      const label = toggleBtn.querySelector('span');
      if (label) {
        // Flip label after Collapse updates aria-expanded
        window.queueMicrotask(() => {
          const isNowExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
          label.textContent = isNowExpanded ? 'Hide' : 'Show';
        });
      } else {
        toggleBtn.textContent = expanded ? 'Show' : 'Hide';
      }
      return;
    }

    const actionBtn = target.closest('[data-ccm-action]');
    if (!actionBtn) return;

    const action = actionBtn.getAttribute('data-ccm-action');
    if (action === 'close') {
      this._hideModal();
    } else if (action === 'accept') {
      this.setAll(true);
      this.savePreferences();
    } else if (action === 'reject') {
      this.setAll(false);
      this.savePreferences();
    } else if (action === 'save') {
      this.savePreferences();
    }
  }

  dispose() {
    this.element.removeEventListener('click', this.onClick);
  }
}

const defaultRoot = document.querySelector('[data-boodoo="cookie-consent-manager"]');
if (defaultRoot) {
  new CookieConsentManager(defaultRoot);
}
