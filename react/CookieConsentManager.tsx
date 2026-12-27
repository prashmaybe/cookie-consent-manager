import React, { useState } from 'react';

export interface CookieCategory {
  id: string;
  label: string;
  count: number;
  description: string;
  required?: boolean;
  defaultEnabled?: boolean;
  cookies?: string[];
}

export interface CookieConsentManagerProps {
  open?: boolean;
  policyUrl?: string;
  categories?: CookieCategory[];
  onSave?: (preferences: Record<string, boolean>) => void;
  onClose?: () => void;
}

const DEFAULT_CATEGORIES: CookieCategory[] = [
  {
    id: 'essential',
    label: 'Essential Cookies',
    count: 1,
    description: 'Cookies required to enable basic website functionality.',
    required: true,
    defaultEnabled: true,
    cookies: ['session_id — Maintains your active session.'],
  },
  {
    id: 'functional',
    label: 'Functional Cookies',
    count: 6,
    description: 'Cookies that are used to enhance the functionality of the website.',
    defaultEnabled: true,
    cookies: [
      'theme_pref — Remembers light/dark mode preference.',
      'locale — Saves your selected language.',
    ],
  },
  {
    id: 'advertising',
    label: 'Advertising Cookies',
    count: 5,
    description: 'Cookies used to deliver advertising that is more relevant to your interests.',
    defaultEnabled: true,
    cookies: ['ad_personalization — Tailors promotional content.'],
  },
  {
    id: 'performance',
    label: 'Performance Cookies',
    count: 6,
    description: 'Cookies used to understand how the website is being used.',
    defaultEnabled: true,
    cookies: ['perf_metrics — Collects anonymous page load timings.'],
  },
  {
    id: 'unclassified',
    label: 'Unclassified',
    count: 12,
    description: 'Cookies that have not yet been categorized.',
    defaultEnabled: true,
    cookies: ['misc_state — Pending classification.'],
  },
];

export function CookieConsentManager({
  open = true,
  policyUrl = '#cookie-policy',
  categories = DEFAULT_CATEGORIES,
  onSave,
  onClose,
}: CookieConsentManagerProps) {
  const [preferences, setPreferences] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    categories.forEach((cat) => {
      initial[cat.id] = cat.required ? true : (cat.defaultEnabled ?? true);
    });
    return initial;
  });
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  if (!open) return null;

  const toggleCategory = (id: string) => {
    setPreferences((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleDetails = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAll = (enabled: boolean) => {
    const next: Record<string, boolean> = {};
    categories.forEach((cat) => {
      next[cat.id] = cat.required ? true : enabled;
    });
    setPreferences(next);
    onSave?.(next);
    onClose?.();
  };

  return (
    <div
      className="modal fade show d-block"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ccm-title"
      aria-describedby="ccm-description"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-bottom">
            <h2 id="ccm-title" className="modal-title fs-xl fw-bold mb-0">
              Your Cookie Preferences
            </h2>
            <button
              type="button"
              className="btn btn-sm text-body p-0.5"
              aria-label="Close cookie preferences"
              onClick={onClose}
            >
              <i className="hi-x fs-lg" aria-hidden="true" />
            </button>
          </div>

          <div className="modal-body">
            <p id="ccm-description" className="text-muted fs-sm mb-1">
              <span>
                We use cookies to improve your experience on this website. You may choose which
                types of cookies to allow and change your preferences at any time. Disabling
                cookies may impact your experience on this website. You can learn more by viewing
                our{' '}
              </span>
              <a href={policyUrl} className="text-primary text-decoration-underline">
                Cookie Policy
              </a>
            </p>

            <div className="list-group list-group-flush border-top">
              {categories.map((cat) => {
                const isExpanded = Boolean(expanded[cat.id]);
                const inputId = `ccm-${cat.id}`;
                const detailsId = `ccm-details-${cat.id}`;
                return (
                  <div key={cat.id} className="list-group-item px-0 py-0.5">
                    <div className="d-flex justify-content-between align-items-start gap-1">
                      <div className="flex-grow-1">
                        <div className="d-flex flex-wrap align-items-baseline gap-0.5">
                          <label
                            htmlFor={inputId}
                            className={`fw-semibold fs-sm mb-0${cat.required ? ' text-muted' : ''}`}
                          >
                            {cat.label}
                          </label>
                          <span className="text-muted fs-xs">({cat.count})</span>
                          <button
                            type="button"
                            className="btn btn-link p-0 fs-xs text-decoration-underline"
                            aria-expanded={isExpanded}
                            aria-controls={detailsId}
                            onClick={() => toggleDetails(cat.id)}
                          >
                            <span>{isExpanded ? 'Hide' : 'Show'}</span>
                          </button>
                        </div>
                        <p className="text-muted fs-xs mb-0">{cat.description}</p>
                        {isExpanded && cat.cookies && (
                          <div id={detailsId} className="bg-light rounded p-0.5 border mt-0.5">
                            {cat.cookies.map((cookie) => (
                              <p key={cookie} className="fs-xs text-muted mb-0">
                                <span>{cookie}</span>
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="form-check form-switch mb-0">
                        <input
                          id={inputId}
                          name={cat.id}
                          type="checkbox"
                          className="form-check-input"
                          checked={Boolean(preferences[cat.id])}
                          disabled={cat.required}
                          aria-label={`Toggle ${cat.label}`}
                          onChange={() => toggleCategory(cat.id)}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="modal-footer border-top d-flex flex-wrap gap-0.5">
            <button
              type="button"
              className="btn btn-outline-secondary flex-grow-1"
              onClick={() => {
                onSave?.(preferences);
                onClose?.();
              }}
            >
              <span>Save Preferences</span>
            </button>
            <button
              type="button"
              className="btn btn-primary flex-grow-1"
              onClick={() => setAll(false)}
            >
              <span>Reject All Cookies</span>
            </button>
            <button
              type="button"
              className="btn btn-primary flex-grow-1"
              onClick={() => setAll(true)}
            >
              <span>Accept All Cookies</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
