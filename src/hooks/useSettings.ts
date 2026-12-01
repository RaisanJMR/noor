import { useCallback, useState } from 'react';
import {
  applySettingsPatch,
  DEFAULT_SETTINGS,
  type Settings,
} from '@/src/lib/settings';

/**
 * Settings live in memory for now, so they reset with every new tab.
 * Persistence through extension storage replaces this in the settings phase.
 */
export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((current) => applySettingsPatch(current, patch));
  }, []);

  return { settings, update };
}
