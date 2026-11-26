import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type IconName =
  | 'home' | 'user' | 'folder' | 'pen' | 'file' | 'mail' | 'github' | 'linkedin' | 'twitter'
  | 'sun' | 'moon' | 'menu' | 'close' | 'code' | 'satellite' | 'notebook' | 'heart' | 'arrow-left';

/** Small inline line-icon set (24x24, currentColor) used by the sidebar, navbar, footer and post lists. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', style: 'display:inline-flex' },
  template: `
    @switch (name) {
      @case ('github') {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.21.09 1.84 1.25 1.84 1.25 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.54.12-3.21 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.67.24 2.9.12 3.21.77.84 1.23 1.92 1.23 3.23 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.69.83.57A12.02 12.02 0 0 0 24 12.29C24 5.78 18.63.5 12 .5Z"/></svg>
      }
      @case ('linkedin') {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>
      }
      @default {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          @switch (name) {
            @case ('home') { <path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/><path d="M10 20v-6h4v6"/> }
            @case ('user') { <circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/> }
            @case ('folder') { <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/> }
            @case ('pen') { <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="M14.5 5.5l3 3"/> }
            @case ('file') { <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/> }
            @case ('mail') { <rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/> }
            @case ('twitter') { <path d="M4 4l16 16M20 4 4 20"/> }
            @case ('sun') { <circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12H5M19 12h2.5M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/> }
            @case ('moon') { <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/> }
            @case ('menu') { <path d="M4 7h16M4 12h16M4 17h16"/> }
            @case ('close') { <path d="M6 6l12 12M18 6 6 18"/> }
            @case ('code') { <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/> }
            @case ('satellite') { <path d="m13 7 4 4-6 6-4-4z"/><path d="m9 5 3 3-2 2-3-3zM17 13l3 3-2 2-3-3z"/><path d="M5 19a3 3 0 0 0 3 0M4 16a6 6 0 0 0 4 4"/> }
            @case ('notebook') { <rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M12 8h4M12 12h4"/> }
            @case ('heart') { <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/> }
            @case ('arrow-left') { <path d="M19 12H5M11 6l-6 6 6 6"/> }
          }
        </svg>
      }
    }
  `,
})
export class Icon {
  @Input({ required: true }) name!: IconName;
  @Input() size = 18;
}
