import { useCallback, useEffect, useRef, useState } from 'react';

const TOAST_MS = 1600;

export function useToast() {
  const [text, setText] = useState('');
  const [visible, setVisible] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((message: string) => {
    window.clearTimeout(timer.current);
    setText(message);
    setVisible(true);
    timer.current = window.setTimeout(() => setVisible(false), TOAST_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { text, visible, show };
}
