<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';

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
  storageKey?: string;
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

const props = withDefaults(defineProps<CookieConsentManagerProps>(), {
  open: true,
  policyUrl: '#cookie-policy',
  categories: () => DEFAULT_CATEGORIES,
  storageKey: 'boodoo_cookie_preferences',
});

const emit = defineEmits<{
  (e: 'save', preferences: Record<string, boolean>): void;
  (e: 'close'): void;
}>();

const preferences = reactive<Record<string, boolean>>({});
const expanded = reactive<Record<string, boolean>>({});
const statusMessage = ref('');

const initPreferences = () => {
  props.categories.forEach((cat) => {
    preferences[cat.id] = cat.required ? true : (cat.defaultEnabled ?? true);
  });
};

initPreferences();

const snapshot = computed<Record<string, boolean>>(() => {
  const result: Record<string, boolean> = {};
  props.categories.forEach((cat) => {
    result[cat.id] = cat.required ? true : Boolean(preferences[cat.id]);
  });
  return result;
});

const persistPreferences = (prefs: Record<string, boolean>) => {
  try {
    window.localStorage.setItem(props.storageKey, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors in restricted contexts
  }
};

const handleSave = () => {
  const prefs = { ...snapshot.value };
  persistPreferences(prefs);
  statusMessage.value = 'Cookie preferences saved.';
  emit('save', prefs);
  emit('close');
};

const handleSetAll = (enabled: boolean) => {
  props.categories.forEach((cat) => {
    preferences[cat.id] = cat.required ? true : enabled;
  });
  const prefs = { ...snapshot.value };
  persistPreferences(prefs);
  statusMessage.value = enabled ? 'All cookies accepted.' : 'Non-essential cookies rejected.';
  emit('save', prefs);
  emit('close');
};

const toggleDetails = (id: string) => {
  expanded[id] = !expanded[id];
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.open) {
    emit('close');
  }
};

watch(
  () => props.categories,
  () => initPreferences()
);

onMounted(() => {
  try {
    const raw = window.localStorage.getItem(props.storageKey);
    if (raw) {
      const saved = JSON.parse(raw) as Record<string, unknown>;
      props.categories.forEach((cat) => {
        if (!cat.required && typeof saved[cat.id] === 'boolean') {
          preferences[cat.id] = saved[cat.id] as boolean;
        }
      });
    }
  } catch {
    // Ignore malformed storage
  }
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <div
    v-if="open"
    class="modal fade show d-block"
    role="dialog"
    aria-modal="true"
    aria-labelledby="ccm-title"
    aria-describedby="ccm-description"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header border-bottom">
          <h2 id="ccm-title" class="modal-title fs-xl fw-bold mb-0">
            Your Cookie Preferences
          </h2>
          <button
            type="button"
            class="btn btn-sm text-body p-0.5"
            aria-label="Close cookie preferences"
            @click="emit('close')"
          >
            <i class="hi-x fs-lg" aria-hidden="true"></i>
          </button>
        </div>

        <div class="modal-body">
          <p id="ccm-description" class="text-muted fs-sm mb-1">
            <span>
              We use cookies to improve your experience on this website. You may choose which
              types of cookies to allow and change your preferences at any time. Disabling
              cookies may impact your experience on this website. You can learn more by viewing
              our
            </span>
            <a :href="policyUrl" class="text-primary text-decoration-underline">Cookie Policy</a>
          </p>

          <p class="visually-hidden" role="status" aria-live="polite">
            <span>{{ statusMessage }}</span>
          </p>

          <div class="list-group list-group-flush border-top">
            <div
              v-for="cat in categories"
              :key="cat.id"
              class="list-group-item px-0 py-0.5"
            >
              <div class="d-flex justify-content-between align-items-start gap-1">
                <div class="flex-grow-1">
                  <div class="d-flex flex-wrap align-items-baseline gap-0.5">
                    <label
                      :for="`ccm-${cat.id}`"
                      class="fw-semibold fs-sm mb-0"
                      :class="{ 'text-muted': cat.required }"
                    >
                      {{ cat.label }}
                    </label>
                    <span class="text-muted fs-xs">({{ cat.count }})</span>
                    <button
                      v-if="cat.cookies && cat.cookies.length"
                      type="button"
                      class="btn btn-link p-0 fs-xs text-decoration-underline"
                      :aria-expanded="Boolean(expanded[cat.id])"
                      :aria-controls="`ccm-details-${cat.id}`"
                      @click="toggleDetails(cat.id)"
                    >
                      <span>{{ expanded[cat.id] ? 'Hide' : 'Show' }}</span>
                    </button>
                  </div>
                  <p class="text-muted fs-xs mb-0">{{ cat.description }}</p>
                  <div
                    v-if="expanded[cat.id] && cat.cookies"
                    :id="`ccm-details-${cat.id}`"
                    class="bg-light rounded p-0.5 border mt-0.5"
                  >
                    <p
                      v-for="cookie in cat.cookies"
                      :key="cookie"
                      class="fs-xs text-muted mb-0"
                    >
                      <span>{{ cookie }}</span>
                    </p>
                  </div>
                </div>
                <div class="form-check form-switch mb-0">
                  <input
                    :id="`ccm-${cat.id}`"
                    v-model="preferences[cat.id]"
                    :name="cat.id"
                    type="checkbox"
                    class="form-check-input"
                    :disabled="cat.required"
                    :aria-label="`Toggle ${cat.label}`"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer border-top d-flex flex-wrap gap-0.5">
          <button
            type="button"
            class="btn btn-outline-secondary flex-grow-1"
            @click="handleSave"
          >
            <span>Save Preferences</span>
          </button>
          <button
            type="button"
            class="btn btn-primary flex-grow-1"
            @click="handleSetAll(false)"
          >
            <span>Reject All Cookies</span>
          </button>
          <button
            type="button"
            class="btn btn-primary flex-grow-1"
            @click="handleSetAll(true)"
          >
            <span>Accept All Cookies</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
