import { useEffect, useRef } from 'react';
import { BACKGROUNDS } from '@/src/lib/backgrounds';
import { TEXT_SIZE, type Settings, type VerseMode } from '@/src/lib/settings';

interface Props {
  open: boolean;
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  onClose: () => void;
}

export function SettingsPanel({ open, settings, onChange, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <aside
      id="settings-panel"
      className={open ? 'panel open' : 'panel'}
      aria-label="Settings"
    >
      <header>
        <h2>Settings</h2>
        <button
          type="button"
          className="panel-close"
          ref={closeRef}
          onClick={onClose}
          aria-label="Close settings"
        >
          ×
        </button>
      </header>

      <h3>Background</h3>
      <div className="sws">
        {BACKGROUNDS.map((preset, index) => (
          <button
            key={preset.name}
            type="button"
            className={index === settings.background ? 'sw on' : 'sw'}
            style={{ background: preset.css }}
            title={preset.name}
            aria-label={`${preset.name} background`}
            aria-pressed={index === settings.background}
            onClick={() => onChange({ background: index })}
          />
        ))}
      </div>

      <h3>Verse</h3>
      <label className="row">
        Show Arabic
        <input
          type="checkbox"
          checked={settings.showArabic}
          onChange={(e) => onChange({ showArabic: e.target.checked })}
        />
      </label>
      <label className="row">
        Show translation
        <input
          type="checkbox"
          checked={settings.showTranslation}
          onChange={(e) => onChange({ showTranslation: e.target.checked })}
        />
      </label>
      <label className="row">
        New verse
        <select
          value={settings.mode}
          onChange={(e) => onChange({ mode: e.target.value as VerseMode })}
        >
          <option value="random">Random each visit</option>
          <option value="daily">Verse of the day</option>
        </select>
      </label>
      <label className="row">
        Text size
        <input
          type="range"
          min={TEXT_SIZE.min}
          max={TEXT_SIZE.max}
          step={TEXT_SIZE.step}
          value={settings.textSize}
          onChange={(e) => onChange({ textSize: e.target.valueAsNumber })}
        />
      </label>

      <h3>Display</h3>
      <label className="row">
        24-hour clock
        <input
          type="checkbox"
          checked={settings.hour24}
          onChange={(e) => onChange({ hour24: e.target.checked })}
        />
      </label>
      <label className="row">
        Star pattern
        <input
          type="checkbox"
          checked={settings.pattern}
          onChange={(e) => onChange({ pattern: e.target.checked })}
        />
      </label>

      <p className="hint">
        Press Space or the right arrow for another verse. Some cards show a short
        excerpt of a longer ayah; those are labelled “(excerpt)”.
      </p>

      <h3>About and credits</h3>
      <div className="about">
        <p>
          Arabic text is the Tanzil Quran Text (Uthmani), © Tanzil Project,
          Creative Commons Attribution 3.0 — verbatim copies only; see{' '}
          <span className="mono">tanzil.net</span>.
        </p>
        <p>
          English is Saheeh International, distributed via Tanzil for
          non-commercial use. No translation replaces the Arabic; check a trusted
          edition before quoting.
        </p>
        <p>
          Noor stores settings only on this device. It does not collect data or
          make network requests. Full terms are in{' '}
          <span className="mono">data/SOURCES.md</span> in the project source.
        </p>
      </div>
    </aside>
  );
}
