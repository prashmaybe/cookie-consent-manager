import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

export interface CookieCategoryRN {
  id: string;
  label: string;
  count: number;
  description: string;
  required?: boolean;
  defaultEnabled?: boolean;
}

export interface CookieConsentManagerRNProps {
  visible: boolean;
  theme?: 'light' | 'dark';
  categories?: CookieCategoryRN[];
  onSave?: (preferences: Record<string, boolean>) => void;
  onClose?: () => void;
}

const DEFAULT_CATEGORIES: CookieCategoryRN[] = [
  {
    id: 'essential',
    label: 'Essential Cookies',
    count: 1,
    description: 'Cookies required to enable basic website functionality.',
    required: true,
    defaultEnabled: true,
  },
  {
    id: 'functional',
    label: 'Functional Cookies',
    count: 6,
    description: 'Cookies that are used to enhance the functionality of the website.',
    defaultEnabled: true,
  },
  {
    id: 'advertising',
    label: 'Advertising Cookies',
    count: 5,
    description: 'Cookies used to deliver advertising that is more relevant to your interests.',
    defaultEnabled: true,
  },
  {
    id: 'performance',
    label: 'Performance Cookies',
    count: 6,
    description: 'Cookies used to understand how the website is being used.',
    defaultEnabled: true,
  },
  {
    id: 'unclassified',
    label: 'Unclassified',
    count: 12,
    description: 'Cookies that have not yet been categorized.',
    defaultEnabled: true,
  },
];

export function CookieConsentManager({
  visible,
  theme = 'light',
  categories = DEFAULT_CATEGORIES,
  onSave,
  onClose,
}: CookieConsentManagerRNProps) {
  const isDark = theme === 'dark';
  const [preferences, setPreferences] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    categories.forEach((cat) => {
      initial[cat.id] = cat.required ? true : (cat.defaultEnabled ?? true);
      cardDark: {
    backgroundColor: '#1e293b',
  },
  textLight: {
    color: '#f8fafc',
  },
  textMutedDark: {
    color: '#94a3b8',
  },
  dividerDark: {
    backgroundColor: '#334155',
  },
  buttonOutlineDark: {
    backgroundColor: '#0f172a',
    borderColor: '#334155',
  },
});
    return initial;
    cardDark: {
    backgroundColor: '#1e293b',
  },
  textLight: {
    color: '#f8fafc',
  },
  textMutedDark: {
    color: '#94a3b8',
  },
  dividerDark: {
    backgroundColor: '#334155',
  },
  buttonOutlineDark: {
    backgroundColor: '#0f172a',
    borderColor: '#334155',
  },
});

  const handleSetAll = (enabled: boolean) => {
    const next: Record<string, boolean> = {};
    categories.forEach((cat) => {
      next[cat.id] = cat.required ? true : enabled;
      cardDark: {
    backgroundColor: '#1e293b',
  },
  textLight: {
    color: '#f8fafc',
  },
  textMutedDark: {
    color: '#94a3b8',
  },
  dividerDark: {
    backgroundColor: '#334155',
  },
  buttonOutlineDark: {
    backgroundColor: '#0f172a',
    borderColor: '#334155',
  },
});
    setPreferences(next);
    onSave?.(next);
    onClose?.();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.card, isDark && styles.cardDark]}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Text style={[styles.title, isDark && styles.textLight]}>Your Cookie Preferences</Text>
              <Pressable onPress={onClose} accessibilityLabel="Close cookie preferences">
                <Text style={[styles.closeText, isDark && styles.textMutedDark]}>✕</Text>
              </Pressable>
            </View>

            <Text style={[styles.description, isDark && styles.textMutedDark]}>
              We use cookies to improve your experience. You may choose which types of cookies to
              allow and change your preferences at any time.
            </Text>

            <View style={[styles.divider, isDark && styles.dividerDark]} />

            {categories.map((cat) => (
              <View key={cat.id} style={styles.row}>
                <View style={styles.rowText}>
                  <Text
                    style={[
                      styles.catLabel,
                      isDark && styles.textLight,
                      cat.required && styles.catLabelDisabled,
                    ]}
                  >
                    {cat.label} ({cat.count})
                  </Text>
                  <Text style={[styles.catDesc, isDark && styles.textMutedDark]}>
                    {cat.description}
                  </Text>
                </View>
                <Switch
                  value={Boolean(preferences[cat.id])}
                  disabled={cat.required}
                  trackColor={{ false: isDark ? '#475569' : '#cbd5e1', true: '#5d95a6' }}
                  thumbColor="#ffffff"
                  onValueChange={(value) =>
                    setPreferences((prev) => ({ ...prev, [cat.id]: value }))
                  }
                />
              </View>
            ))}

            <View style={[styles.divider, isDark && styles.dividerDark]} />

            <View style={styles.footer}>
              <Pressable
                style={[styles.button, styles.buttonOutline, isDark && styles.buttonOutlineDark]}
                onPress={() => {
                  onSave?.(preferences);
                  onClose?.();
                }}
              >
                <Text style={[styles.buttonOutlineText, isDark && styles.textLight]}>
                  Save Preferences
                </Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonPrimary]}
                onPress={() => handleSetAll(false)}
              >
                <Text style={styles.buttonPrimaryText}>Reject All Cookies</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonPrimary]}
                onPress={() => handleSetAll(true)}
              >
                <Text style={styles.buttonPrimaryText}>Accept All Cookies</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '90%',
    borderRadius: 12,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  closeText: {
    fontSize: 18,
    color: '#64748b',
    paddingHorizontal: 6,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    color: '#475569',
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 12,
  },
  rowText: {
    flex: 1,
  },
  catLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 2,
  },
  catLabelDisabled: {
    color: '#64748b',
  },
  catDesc: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 17,
  },
  footer: {
    gap: 8,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonOutline: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
  },
  buttonOutlineText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  buttonPrimary: {
    backgroundColor: '#5d95a6',
  },
  buttonPrimaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  cardDark: {
    backgroundColor: '#1e293b',
  },
  textLight: {
    color: '#f8fafc',
  },
  textMutedDark: {
    color: '#94a3b8',
  },
  dividerDark: {
    backgroundColor: '#334155',
  },
  buttonOutlineDark: {
    backgroundColor: '#0f172a',
    borderColor: '#334155',
  },
});
