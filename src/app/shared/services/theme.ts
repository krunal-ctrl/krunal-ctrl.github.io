import { Injectable, afterNextRender, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

/** Accent colours offered by the sidebar colour picker; each maps to a `--theme-*` token in styles.scss. */
export const ACCENTS = ['pink', 'lavender', 'green', 'blue'] as const;
export type Accent = (typeof ACCENTS)[number];

const MODE_KEY = 'theme';
const ACCENT_KEY = 'accent';
const DEFAULT_ACCENT: Accent = 'pink';

@Injectable({ providedIn: 'root' })
export class Theme {
  readonly mode = signal<ThemeMode>('light');
  readonly accent = signal<Accent>(DEFAULT_ACCENT);

  constructor() {
    afterNextRender(() => {
      const stored = this.read(MODE_KEY) as ThemeMode | null;
      const initial = stored ?? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      this.applyMode(initial, false);

      const accent = this.read(ACCENT_KEY) as Accent | null;
      this.applyAccent(accent && ACCENTS.includes(accent) ? accent : DEFAULT_ACCENT, false);
    });
  }

  toggle(): void {
    this.applyMode(this.mode() === 'dark' ? 'light' : 'dark', true);
  }

  setAccent(accent: Accent): void {
    this.applyAccent(accent, true);
  }

  private applyMode(mode: ThemeMode, persist: boolean): void {
    this.mode.set(mode);
    document.documentElement.setAttribute('data-theme', mode);
    if (persist) this.write(MODE_KEY, mode);
  }

  private applyAccent(accent: Accent, persist: boolean): void {
    this.accent.set(accent);
    document.documentElement.setAttribute('data-accent', accent);
    if (persist) this.write(ACCENT_KEY, accent);
  }

  // localStorage can throw (private mode, blocked storage) - theming must still work without it.
  private read(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private write(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* ignore */
    }
  }
}
