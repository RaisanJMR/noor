import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Background } from './components/Background';
import { Clock } from './components/Clock';
import { Dock } from './components/Dock';
import { SettingsPanel } from './components/SettingsPanel';
import { Toast } from './components/Toast';
import { Verse } from './components/Verse';
import { translationOf } from './data';
import { useClock } from './hooks/useClock';
import { useSettings } from './hooks/useSettings';
import { useToast } from './hooks/useToast';
import { useVerse } from './hooks/useVerse';
import { formatForClipboard } from './lib/verseText';

/** Controls where the shortcut keys already mean something else. */
const TEXT_CONTROLS = 'input, select, textarea, [contenteditable]';
const ACTIVATABLE = 'button, a[href]';

export function App() {
  const { settings, update } = useSettings();
  const now = useClock();
  const { verse, fading, next } = useVerse(settings.mode);
  const toast = useToast();
  const [panelOpen, setPanelOpen] = useState(false);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);

  const translation = translationOf(verse, 'en');

  const closePanel = useCallback(() => {
    setPanelOpen(false);
    settingsButtonRef.current?.focus();
  }, []);

  const togglePanel = useCallback(() => {
    if (panelOpen) closePanel();
    else setPanelOpen(true);
  }, [panelOpen, closePanel]);

  const showToast = toast.show;
  const copyVerse = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(formatForClipboard(verse, translation));
      showToast('Verse copied');
    } catch {
      showToast('Copy is not available here');
    }
  }, [verse, translation, showToast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (panelOpen) closePanel();
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(TEXT_CONTROLS)) return;

      const isSpace = event.key === ' ';
      // Space on a focused button already activates that button.
      if (isSpace && target?.closest(ACTIVATABLE)) return;

      if (isSpace || event.key === 'ArrowRight' || event.key.toLowerCase() === 'n') {
        if (isSpace) event.preventDefault();
        next();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [panelOpen, closePanel, next]);

  return (
    <div className="app" style={{ '--s': settings.textSize } as CSSProperties}>
      <Background background={settings.background} pattern={settings.pattern} />

      <main>
        <Clock now={now} hour24={settings.hour24} />
        <Verse
          verse={verse}
          translation={translation}
          showArabic={settings.showArabic}
          showTranslation={settings.showTranslation}
          fading={fading}
        />
      </main>

      <Dock
        onNext={next}
        onCopy={copyVerse}
        onToggleSettings={togglePanel}
        settingsOpen={panelOpen}
        settingsButtonRef={settingsButtonRef}
      />
      <SettingsPanel
        open={panelOpen}
        settings={settings}
        onChange={update}
        onClose={closePanel}
      />
      <Toast text={toast.text} visible={toast.visible} />
    </div>
  );
}
