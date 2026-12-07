import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IS_PRODUCTION_ADS, PRODUCT_CONFIG } from './product.config';
import {
  ALLOWED_PUBLISHERS,
  DEV_REMOTE_AD_CONFIG_URL,
  PROD_UNIT_IDS,
  REMOTE_AD_CONFIG_BASE_URL,
  TEST_PUBLISHER_ID,
  TEST_UNIT_IDS,
} from './remoteAdConstants';
import { INTERSTITIAL_COOLDOWN_SEC, INTERSTITIAL_EVERY_N_TAPS } from '../constants/admob';

export interface FormatConfig {
  enabled: boolean;
  unitId: string;
}
export interface InterstitialConfig extends FormatConfig {
  everyNTaps: number;
  cooldownSec: number;
}
export interface AdsConfig {
  appOpen: FormatConfig;
  banner: FormatConfig;
  interstitial: InterstitialConfig;
  native: FormatConfig;
}

const CACHE_KEY = 'remote_ad_config_v1';
const FETCH_TIMEOUT_MS = 5000;
const MAX_BYTES = 10 * 1024;

/** UTF-8 byte length of a string (the 10 KB limit is in bytes, not UTF-16 characters). */
function utf8Bytes(s: string): number {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c < 0x80) n += 1;
    else if (c < 0x800) n += 2;
    else if (c >= 0xd800 && c <= 0xdbff) { n += 4; i++; }
    else n += 3;
  }
  return n;
}
const UNIT_ID_RE = /^ca-app-pub-(\d{16})\/\d{10}$/;
const FORMATS = ['appOpen', 'banner', 'interstitial', 'native'] as const;
type Format = (typeof FORMATS)[number];

// Bundled defaults (used until a valid cache or first-launch fetch is available, and whenever both fail):
// this app's PROD units when IS_PRODUCTION_ADS is true (same values as the live JSON), Google test units otherwise.
function buildDefaults(): AdsConfig {
  const u = IS_PRODUCTION_ADS ? PROD_UNIT_IDS : TEST_UNIT_IDS;
  return {
    appOpen: { enabled: true, unitId: u.appOpen },
    banner: { enabled: true, unitId: u.banner },
    interstitial: {
      enabled: true,
      unitId: u.interstitial,
      everyNTaps: INTERSTITIAL_EVERY_N_TAPS,
      cooldownSec: INTERSTITIAL_COOLDOWN_SEC,
    },
    native: { enabled: true, unitId: u.native },
  };
}

// Lenovo port (R3b): this project keeps IS_PRODUCTION_ADS in product.config.ts, and its App ID field is
// admob.prodPublisherId.android (Google test App ID while IS_PRODUCTION_ADS is false). So with the flag false the
// guard below is always on and remote/cache values never replace the Google test units.
// Guard: only when the app runs with Google's TEST App ID (product.config.ts) are all unit IDs forced to the Google test unit,
// whatever the bundle, cache or JSON says. With the app's own App ID the guard is off and release builds serve the accepted
// values as they are (JSON, cache or bundled defaults); __DEV__ still forces test units. Release builds log nothing.
const APP_ID_IS_TEST = PRODUCT_CONFIG.admob.prodPublisherId.android.indexOf('ca-app-pub-' + TEST_PUBLISHER_ID + '~') === 0;

function forceTestUnits(a: AdsConfig): AdsConfig {
  return {
    appOpen: { ...a.appOpen, unitId: TEST_UNIT_IDS.appOpen },
    banner: { ...a.banner, unitId: TEST_UNIT_IDS.banner },
    interstitial: { ...a.interstitial, unitId: TEST_UNIT_IDS.interstitial },
    native: { ...a.native, unitId: TEST_UNIT_IDS.native },
  };
}

// accepted = values from bundle/cache/JSON. served = what the app uses (dev builds and the test App ID force test unit IDs).
function toServed(a: AdsConfig): AdsConfig {
  if (__DEV__) return forceTestUnits(a);
  if (!APP_ID_IS_TEST) return a;
  return forceTestUnits(a);
}

let accepted: AdsConfig = buildDefaults();
let served: AdsConfig = toServed(accepted);
let source: 'bundle' | 'cache' = 'bundle';

// First launch only (no valid cache): ads wait for the fetch, max WAIT_MAX_MS, then use the fetched values.
const WAIT_MAX_MS = 3000;
let needsWait = true; // true until a valid cache is found at startup
let settled = false; // first-launch fetch finished (or skipped)
let frozen = false; // a waiter timed out: late fetch result must not change the session config
let fetchStartAt = 0;
let waitInfo = 'none'; // '<ms>' | 'timeout' | 'none'
let appliedNow = false;
const settleWaiters: Array<() => void> = [];

function settleNow() {
  if (settled) return;
  settled = true;
  if (fetchStartAt > 0 && waitInfo === 'none' && needsWait) waitInfo = String(Date.now() - fetchStartAt);
  const w = settleWaiters.splice(0);
  for (const f of w) {
    try {
      f();
    } catch (_) {}
  }
}

/** True while the first-launch fetch is still pending (never true when a cache was present). */
export function isInitialConfigPending(): boolean {
  return needsWait && !settled;
}

/** Resolves when the first-launch fetch settles or timeoutMs passes (from fetch start). Immediate if cache present. Never rejects. */
export function waitForInitialConfig(timeoutMs: number = WAIT_MAX_MS): Promise<void> {
  if (!isInitialConfigPending()) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const elapsed = fetchStartAt > 0 ? Date.now() - fetchStartAt : 0;
    const timer = setTimeout(() => {
      if (!settled) {
        frozen = true;
        waitInfo = 'timeout';
      }
      resolve();
    }, Math.max(0, timeoutMs - elapsed));
    settleWaiters.push(() => {
      clearTimeout(timer);
      resolve();
    });
  });
}

/** Hook: false until the initial config is usable (true at once when a cache was present). */
export function useInitialConfigReady(): boolean {
  const [ready, setReady] = useState(() => !isInitialConfigPending());
  useEffect(() => {
    if (ready) return;
    let cancelled = false;
    waitForInitialConfig().then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [ready]);
  return ready;
}

/** Never throws. Returns defaults until resolveInitial() finishes. */
export function getRemoteAdConfig(): AdsConfig {
  return served;
}

type Validation = { ok: true; value: AdsConfig } | { ok: false; reason: string };

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

// Whole file rejected if any check fails. Unknown keys are dropped.
function validate(raw: unknown): Validation {
  try {
    if (!isObj(raw)) return { ok: false, reason: 'not-object' };
    if (raw.schema !== 1) return { ok: false, reason: 'schema' };
    if (!isObj(raw.ads)) return { ok: false, reason: 'ads-missing' };
    const out: Partial<Record<Format, any>> = {};
    for (const f of FORMATS) {
      const e = (raw.ads as Record<string, unknown>)[f];
      if (!isObj(e)) return { ok: false, reason: f + '-missing' };
      if (typeof e.enabled !== 'boolean') return { ok: false, reason: f + '.enabled' };
      if (typeof e.unitId !== 'string') return { ok: false, reason: f + '.unitId' };
      const m = UNIT_ID_RE.exec(e.unitId);
      if (!m) return { ok: false, reason: f + '.unitId-format' };
      if (ALLOWED_PUBLISHERS.indexOf(m[1]) < 0) return { ok: false, reason: f + '.publisher' };
      const item: any = { enabled: e.enabled, unitId: e.unitId };
      if (f === 'interstitial') {
        const n = e.everyNTaps;
        const c = e.cooldownSec;
        if (typeof n !== 'number' || !Number.isInteger(n) || n < 3 || n > 20) {
          return { ok: false, reason: 'interstitial.everyNTaps' };
        }
        if (typeof c !== 'number' || !Number.isInteger(c) || c < 0 || c > 600) {
          return { ok: false, reason: 'interstitial.cooldownSec' };
        }
        item.everyNTaps = n;
        item.cooldownSec = c;
      }
      out[f] = item;
    }
    return { ok: true, value: out as AdsConfig };
  } catch (_) {
    return { ok: false, reason: 'exception' };
  }
}

function buildUrl(): string {
  let url = '';
  if (__DEV__ && DEV_REMOTE_AD_CONFIG_URL) {
    url = DEV_REMOTE_AD_CONFIG_URL;
  } else if (REMOTE_AD_CONFIG_BASE_URL) {
    url = REMOTE_AD_CONFIG_BASE_URL.replace(/\/+$/, '') + '/v1/' + PRODUCT_CONFIG.android.package + '.json';
  }
  if (!url) return '';
  if (url.indexOf('https://') === 0) return url;
  if (__DEV__ && url.indexOf('http://localhost') === 0) return url;
  return '';
}

/** Reads + validates the cache. Call before the app renders. Never throws. */
export async function resolveInitial(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (raw === null) return;
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(raw);
    } catch (_) {}
    const v = validate(parsed);
    if (v.ok) {
      accepted = v.value;
      served = toServed(accepted);
      source = 'cache';
      needsWait = false;
    } else {
      try {
        await AsyncStorage.removeItem(CACHE_KEY);
      } catch (_) {}
    }
  } catch (_) {
    // keep defaults
  }
}

// Dev-only log. Release builds log nothing.
function log(fetchResult: string) {
  if (!__DEV__) return;
  try {
    const applied = appliedNow ? 'now' : 'next';
    console.log('[RemoteAdConfig] source=' + source + ' fetch=' + fetchResult + ' applied=' + applied + ' wait=' + waitInfo);
    for (const f of FORMATS) {
      const a: any = accepted[f];
      const s: any = served[f];
      let line = '[RemoteAdConfig] ' + f + ' accepted=' + a.unitId + ' served=' + s.unitId + ' enabled=' + s.enabled;
      if (f === 'interstitial') line += ' everyNTaps=' + s.everyNTaps + ' cooldownSec=' + s.cooldownSec;
      console.log(line);
    }
  } catch (_) {}
}

/** Once per cold start, after the app is ready. Result applies on the NEXT launch. Never throws. */
export async function startRemoteFetch(): Promise<void> {
  let result = 'error';
  fetchStartAt = Date.now();
  try {
    const url = buildUrl();
    if (!url) {
      result = 'skipped';
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
    try {
      const sep = url.indexOf('?') >= 0 ? '&' : '?';
      const res = await fetch(url + sep + 't=' + Date.now(), {
        signal: ctrl.signal,
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      if (!res.ok) {
        result = 'error';
        return;
      }
      const text = await res.text();
      if (utf8Bytes(text) > MAX_BYTES) {
        result = 'invalid:too-large';
        return;
      }
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch (_) {
        result = 'invalid:json';
        return;
      }
      const v = validate(parsed);
      if (!v.ok) {
        result = 'invalid:' + v.reason;
        return;
      }
      // First launch (no cache at startup, no waiter timed out): use the fetched values in this session too.
      if (needsWait && !frozen) {
        accepted = v.value;
        served = toServed(accepted);
        appliedNow = true;
      }
      try {
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({ schema: 1, ads: v.value }));
      } catch (_) {}
      result = 'ok';
    } finally {
      clearTimeout(timer);
    }
  } catch (_) {
    result = 'error';
  } finally {
    settleNow();
    log(result);
  }
}
