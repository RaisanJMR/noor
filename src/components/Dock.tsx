import type { RefObject } from 'react';
import { CopyIcon, NextIcon, SettingsIcon } from './Icons';

interface Props {
  onNext: () => void;
  onCopy: () => void;
  onToggleSettings: () => void;
  settingsOpen: boolean;
  settingsButtonRef: RefObject<HTMLButtonElement | null>;
}

export function Dock({
  onNext,
  onCopy,
  onToggleSettings,
  settingsOpen,
  settingsButtonRef,
}: Props) {
  return (
    <div className="dock">
      <button
        type="button"
        onClick={onNext}
        aria-label="Show another verse"
        title="Another verse (Space)"
      >
        <NextIcon />
      </button>
      <button type="button" onClick={onCopy} aria-label="Copy verse" title="Copy verse">
        <CopyIcon />
      </button>
      <button
        type="button"
        ref={settingsButtonRef}
        onClick={onToggleSettings}
        aria-label={settingsOpen ? 'Close settings' : 'Open settings'}
        aria-expanded={settingsOpen}
        aria-controls="settings-panel"
        title="Settings"
      >
        <SettingsIcon />
      </button>
    </div>
  );
}
