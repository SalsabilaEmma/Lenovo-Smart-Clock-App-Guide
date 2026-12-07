// Shared state for full-screen ads (interstitial + App Open).
// Module-level (not React state) so every ad manager reads/writes the same flags.
import { getRemoteAdConfig } from '../config/remoteAdConfig';

const state: { showing: boolean; lastClosedAt: number } = {
  showing: false,
  // 0 = no cooldown at launch.
  lastClosedAt: 0,
};

/** Cooldown after a full-screen ad CLOSED: cooldownSec from RemoteAdConfig (JSON, cache or bundled default) * 1000. */
export function getFullscreenCooldownMs(): number {
  return getRemoteAdConfig().interstitial.cooldownSec * 1000;
}

export function isFullscreenShowing(): boolean {
  return state.showing;
}

export function markFullscreenOpened(): void {
  state.showing = true;
}

export function markFullscreenClosed(): void {
  state.showing = false;
  state.lastClosedAt = Date.now();
}

export function isInCooldown(): boolean {
  return Date.now() - state.lastClosedAt < getFullscreenCooldownMs();
}
