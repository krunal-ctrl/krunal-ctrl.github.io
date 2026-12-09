import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type SketchName =
  | 'arrow' | 'receipt' | 'bowl' | 'plane' | 'chat' | 'robot' | 'printer' | 'wave' | 'play'
  | 'notebook' | 'earth' | 'squiggle' | 'signal' | 'arrow-back' | 'laptop';

/** viewBox per sketch; everything else is drawn on a 48x48 grid. */
const VIEWBOX: Partial<Record<SketchName, string>> = {
  arrow: '0 0 120 80',
  squiggle: '0 0 120 14',
  'arrow-back': '0 0 60 30',
};

/**
 * Hand-drawn doodles (wobbly line art in the site's ink colour). Every path uses pathLength="1",
 * so the stroke "draws itself" in on load - or, inside a `.reveal`, once the Reveal directive
 * marks it `.in`. Shown fully drawn for reduced-motion visitors.
 */
@Component({
  selector: 'app-sketch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg [attr.viewBox]="viewBox" fill="none" xmlns="http://www.w3.org/2000/svg">
      @switch (name) {
        @case ('arrow') {
          <path pathLength="1" d="M6 10 C28 4 52 8 68 22 C80 33 85 46 88 62" />
          <path pathLength="1" class="late" d="M77 55 C81 60 85 65 88.5 70 C92 63 95 58 99 53" />
        }
        @case ('arrow-back') {
          <path pathLength="1" d="M56 7 C44 3 28 6 9.5 18.5" />
          <path pathLength="1" class="late" d="M18.5 11.5 C15.5 14 12.5 16.6 9 19 C12.6 20.2 16.4 21.4 20 23" />
        }
        @case ('squiggle') {
          <path pathLength="1" d="M3 8 C12 2 18 13 27 7 S42 2 50 8 S66 13 74 7 S90 2 98 8 S112 12 117 6" />
        }
        @case ('receipt') {
          <path pathLength="1" d="M13 6.5 C19 5.6 29 6.8 35.2 6 C35.6 17 35.1 29 35.6 40 L32 37.4 L28.6 40.4 L25 37.6 L21.4 40.6 L18 37.6 L14.4 40.2 L12.6 38 C13 28 12.3 16.5 13 6.5 Z" />
          <path pathLength="1" class="late" d="M17.5 14 C21.5 13.6 26.5 14.3 31 13.8 M17.5 20 C20.5 19.7 24.5 20.3 28 19.9 M17.5 26 C21.5 25.6 26.5 26.3 31 25.8 M25.5 31.8 C27.5 31.5 29.5 32 31 31.7" />
        }
        @case ('bowl') {
          <path pathLength="1" d="M6.5 24.5 C17 23.6 31 24.4 41.5 23.8 C41 33.5 33.5 40.6 24 40.4 C14.5 40.2 7.2 33.6 6.5 24.5 Z" />
          <path pathLength="1" class="late" d="M18 19 C15.6 15.8 20 13.5 17.8 9.5 M25 18 C22.8 14.8 27.2 12.6 25 8.6 M32 19 C29.8 16 34 13.8 32 10.2" />
          <path pathLength="1" class="late" d="M29.5 21.5 L42 6.5 M33.5 22 L44.5 9.5" />
        }
        @case ('plane') {
          <path pathLength="1" d="M24 5 C26.2 5.2 26.6 9 26.6 14.2 L41.2 22.8 L41 26.6 L26.6 22.2 L26.2 33 L31.2 36.8 L31 40.2 L24 38.2 L17 40.2 L16.8 36.8 L21.8 33 L21.4 22.2 L7 26.6 L6.8 22.8 L21.4 14.2 C21.4 9 21.8 5.2 24 5 Z" />
          <path pathLength="1" class="late" d="M4 44 C8 42.5 10 45.5 14 44 M18 44 C21 42.8 23 45.2 26 44" />
        }
        @case ('chat') {
          <path pathLength="1" d="M7.2 10.5 C7 7.4 9 6.2 12.2 6.2 C18 6 24 6.4 29 6.1 C32.2 6 34.2 8 34 11 C34.2 14 33.8 17 34 20 C34.2 23.2 32 25 29 25 L17.4 25.2 L11 30.4 L12.2 25 C9 25.2 7 23.2 7.2 20 Z" />
          <path pathLength="1" class="late" d="M37.6 17.8 C40.6 17.6 42 19.6 42 22.2 C42.2 25 41.8 27.6 42 30.2 C42.2 32.6 40.6 34.2 38 34 L37 39.2 L32 34 L24.2 34.2 C21.6 34.2 20 32.6 20.2 30 L20 28.8" />
          <path pathLength="1" class="late" d="M14.6 15.6 L15 15.6 M20.4 15.6 L20.8 15.6 M26.2 15.6 L26.6 15.6" />
        }
        @case ('robot') {
          <path pathLength="1" d="M12.2 16.5 C12 13.2 14 12 17 12.2 C22 11.8 26.5 12.4 31 12 C34 12 36.2 13.4 36 16.4 C36.4 21.6 35.6 27 36 32 C36 35 34.2 36.2 31 36 C26 36.4 21.5 35.6 17 36 C14 36.2 12 34.8 12.2 32 C11.8 27 12.4 21.5 12.2 16.5 Z" />
          <path pathLength="1" class="late" d="M24 12 C24.2 10 23.8 8.6 24 7 M22.4 5.4 C22.6 4 25.6 4 25.6 5.6 C25.6 7 22.4 7 22.4 5.4 Z M19 21.8 L19.2 25.2 M29 21.8 L28.8 25.2 M19 30 C22 32.2 26 32.2 29 30 M12 21 L9 21.2 L9.2 27 L12 27 M36 21 L39 21.2 L38.8 27 L36 27" />
        }
        @case ('printer') {
          <path pathLength="1" d="M14 18 C14.2 14 13.8 10.5 14 7 C20.5 6.6 27.5 7.4 34 7 C34.2 10.6 33.8 14.4 34 18" />
          <path pathLength="1" d="M14 32.2 L8.8 32 C7 32.2 6 31 6.2 29 C6 26 6.4 23.6 6.2 21 C6.2 19 7.4 18 9.2 18.2 C19 17.8 29 18.4 38.8 18 C40.8 18 42 19.2 41.8 21.2 C42 24 41.6 27 41.8 30 C42 31.4 41 32.2 39.4 32 L34 32.2" />
          <path pathLength="1" class="late" d="M14.2 27 C20.6 26.8 27.4 27.2 33.8 27 C34 31.6 33.6 36.4 34 41 C27.4 41.2 20.6 40.8 14 41.2 C14.2 36.4 13.8 31.6 14.2 27 Z M18 32 L30 31.8 M18 36.2 L26 36 M35.6 23 L36 23" />
        }
        @case ('wave') {
          <path pathLength="1" d="M5 24 L5.2 24.4 M10.6 18.4 C10.8 22 10.4 26 10.6 29.6 M16.2 12.2 C16.4 20 15.8 28 16.2 35.8 M21.8 19.2 C22 22.4 21.6 25.6 21.8 28.8 M27.4 8.4 C27.6 18.8 27 29.2 27.4 39.6" />
          <path pathLength="1" class="late" d="M33 16 C33.2 21.4 32.8 26.6 33 32 M38.6 21 C38.8 23 38.4 25 38.6 27 M44 18.6 C44.2 22.2 43.8 25.8 44 29.4" />
        }
        @case ('play') {
          <path pathLength="1" d="M7.2 13.2 C7 10.2 9 9 12 9.2 C20 8.8 28 9.4 36 9 C39 9 41 10.4 40.8 13.2 C41.2 19 40.6 24.6 41 30.2 C41 33 39.2 34.2 36 34 C28 34.4 20 33.6 12 34 C9 34.2 7 32.8 7.2 30 C6.8 24.4 7.4 18.8 7.2 13.2 Z" />
          <path pathLength="1" class="late" d="M20.6 15.8 C23.8 17.6 27 19.4 30.2 21.6 C27 23.8 23.8 25.6 20.6 27.4 C20.8 23.6 20.4 19.6 20.6 15.8 Z M10 40 C16.6 39.6 23.4 40.4 30 40 M10 44.4 C14 44.2 18 44.6 22 44.4" />
        }
        @case ('laptop') {
          <path pathLength="1" d="M9.2 10.4 C9 8.6 10.2 7.8 11.8 8 C20 7.6 28.2 8.4 36.4 8 C38.2 8 39.2 8.8 39 10.6 C39.4 17 38.6 23.6 39 30 C29 30.4 19 29.6 9 30.2 C9.4 23.6 8.8 17 9.2 10.4 Z" />
          <path pathLength="1" d="M4 31.2 C17 30.6 31 31.6 44 31 C43.6 33.8 41.8 35.2 39.4 35 C29 35.4 18.6 34.6 8.4 35.2 C6 35.2 4.4 33.6 4 31.2 Z" />
          <path pathLength="1" class="late" d="M18.6 14.8 C17.2 16.2 15.8 17.6 14.2 19 C15.8 20.4 17.2 21.8 18.6 23.2 M29.4 14.8 C30.8 16.2 32.2 17.6 33.8 19 C32.2 20.4 30.8 21.8 29.4 23.2 M26.2 13.6 C25 17.2 23.6 20.8 22.2 24.4 M21 33 C23 32.8 25 33.2 27 33" />
        }
        @case ('notebook') {
          <path pathLength="1" d="M12.4 6.2 C20.4 5.8 28.4 6.4 36.2 6 C38.2 6.2 39.2 7.2 39 9.2 C39.4 19.4 38.6 29.6 39 39.8 C39.2 42 38 43 36 42.8 C28 43.2 20.2 42.6 12.2 43 C12.6 30.6 11.8 18.6 12.4 6.2 Z" />
          <path pathLength="1" class="late" d="M8.6 12 C10.6 11.6 13 12.4 15.4 12 M8.6 19 C10.6 18.6 13 19.4 15.4 19 M8.6 26 C10.6 25.6 13 26.4 15.4 26 M8.6 33 C10.6 32.6 13 33.4 15.4 33" />
          <path pathLength="1" class="late" d="M20 14.2 C24.4 13.8 28.6 14.4 33 14 M20 20.2 C23.6 19.8 27.4 20.4 31 20 M20 26.2 C24.4 25.8 28.6 26.4 33 26 M20 32.2 C22.4 32 24.6 32.4 27 32.2" />
        }
        @case ('signal') {
          <path pathLength="1" d="M8 31 C12.6 27 12.8 21 8.4 16.8" />
          <path pathLength="1" class="late" d="M16 37.6 C23.4 30.6 23.6 17.6 16.4 10.4 M24.4 44 C35 34 35.2 14 24.6 3.8" />
        }
        @case ('earth') {
          <path pathLength="1" d="M24 6.2 C34.4 5.8 42.4 14 42 24.4 C41.8 34.6 33.8 42.4 23.6 42 C13.6 41.8 5.8 33.8 6.2 23.8 C6.4 14 14.2 6.4 24 6.2 Z" />
          <path pathLength="1" class="late" d="M12.4 14.6 C16.6 13.8 17.8 18.2 22 18 C24.2 22.2 19 24 17 27.2 C15 29.6 11.6 28.2 9.6 25 M28 10.2 C30.2 14.2 34.2 13 35.2 17.2 C36.4 21.4 31.2 21.4 30.2 25.4 C29.2 29.6 33.4 31.2 31.2 35.4" />
        }
      }
    </svg>
  `,
  styles: `
    :host { display: inline-block; line-height: 0; color: var(--ink-soft); }
    svg { width: 100%; height: auto; overflow: visible; }
    path {
      stroke: currentColor;
      stroke-width: 2.2;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-dasharray: 1;
      stroke-dashoffset: 1;
      animation: draw 1s cubic-bezier(0.65, 0, 0.35, 1) var(--draw-delay, 0.3s) forwards;
    }
    path.late { animation-delay: calc(var(--draw-delay, 0.3s) + 0.55s); animation-duration: 0.8s; }
    @keyframes draw { to { stroke-dashoffset: 0; } }

    /* inside a not-yet-revealed .reveal, wait until it scrolls into view */
    :host-context(.reveal:not(.in)) path { animation-play-state: paused; }

    @media (prefers-reduced-motion: reduce) {
      path { animation: none; stroke-dashoffset: 0; }
    }
  `,
})
export class Sketch {
  @Input({ required: true }) name!: SketchName;

  get viewBox(): string {
    return VIEWBOX[this.name] ?? '0 0 48 48';
  }
}
