import { useCallback, useEffect, useRef } from 'react';

const DEFAULT_DELAY_MS = 400;
const DEFAULT_INTERVAL_MS = 100;

interface Options {
  /** When false, any running repeat stops and new presses are ignored. Default true. */
  enabled?: boolean;
  /** Wait before repeating starts. Default 400 ms. */
  delayMs?: number;
  /** Time between repeats. Default 100 ms. */
  intervalMs?: number;
}

/**
 * Press-and-hold repeat for stepper buttons.
 * Fires `action` once on press-in, then after `delayMs` repeats every `intervalMs`
 * until press-out, until `enabled` turns false, or until unmount.
 * Spread the returned handlers onto a Pressable (do not also wire onPress,
 * or the first step fires twice).
 */
export default function useHoldRepeat(action: () => void, options: Options = {}) {
  const { enabled = true, delayMs = DEFAULT_DELAY_MS, intervalMs = DEFAULT_INTERVAL_MS } = options;

  const actionRef = useRef(action);
  actionRef.current = action;

  const delayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const repeatTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (delayTimer.current !== null) {
      clearTimeout(delayTimer.current);
      delayTimer.current = null;
    }
    if (repeatTimer.current !== null) {
      clearInterval(repeatTimer.current);
      repeatTimer.current = null;
    }
  }, []);

  const onPressIn = useCallback(() => {
    if (!enabled) return;
    stop();
    actionRef.current();
    delayTimer.current = setTimeout(() => {
      delayTimer.current = null;
      repeatTimer.current = setInterval(() => actionRef.current(), intervalMs);
    }, delayMs);
  }, [enabled, delayMs, intervalMs, stop]);

  // Stop as soon as the button becomes disabled (for example a limit was reached
  // mid-hold), so no timer keeps running while the finger is still down.
  useEffect(() => {
    if (!enabled) stop();
  }, [enabled, stop]);

  // Clear every timer on unmount.
  useEffect(() => stop, [stop]);

  return { onPressIn, onPressOut: stop };
}
