import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { ACCENTS, Accent, Theme } from '../../services/theme';

/** Accent-colour dropdown (sidebar + navbar). Choice is stored by the Theme service. */
@Component({
  selector: 'app-color-picker',
  template: `
    <div class="dropdown tooltip-container">
      <button
        type="button"
        class="icon-btn"
        [class.active]="open()"
        aria-label="Accent colour"
        [attr.aria-expanded]="open()"
        (click)="open.set(!open())"
      >
        <span class="circle" [class]="'circle circle-' + theme.accent()"></span>
      </button>
      @if (open()) {
        <div class="dropdown-results" role="listbox" aria-label="Accent colour">
          @for (a of accents; track a) {
            <button
              type="button"
              class="dropdown-option"
              role="option"
              [attr.aria-selected]="theme.accent() === a"
              [attr.aria-label]="a"
              (click)="pick(a)"
            >
              <span class="circle" [class]="'circle circle-' + a"></span>
            </button>
          }
        </div>
      } @else {
        <span class="tooltip">Colour</span>
      }
    </div>
  `,
  styles: `
    .dropdown { position: relative; }
    .dropdown-results {
      position: absolute;
      top: 44px;
      left: 50%;
      z-index: 99;
      display: flex;
      flex-direction: column;
      padding: 0.4rem 0;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-elevated);
      transform: translateX(-50%);
      animation: drop-in 0.2s var(--ease-out);
    }
    .dropdown-option {
      display: flex;
      padding: 0.5rem 1rem;
      background: none;
      border: 0;
      cursor: pointer;
    }
    .dropdown-option:hover { background: var(--bg-hover); }
    .dropdown-option[aria-selected='true'] .circle { box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px currentColor; color: var(--ink-soft); }
    .dropdown-option .circle { transition: transform 0.2s var(--ease-spring); }
    .dropdown-option:hover .circle { transform: scale(1.25); }
    @keyframes drop-in { from { opacity: 0; transform: translate(-50%, -6px); } to { opacity: 1; transform: translateX(-50%); } }
  `,
})
export class ColorPicker {
  readonly theme = inject(Theme);
  readonly accents = ACCENTS;
  readonly open = signal(false);
  private readonly host = inject(ElementRef<HTMLElement>);

  pick(accent: Accent): void {
    this.theme.setAccent(accent);
    this.open.set(false);
  }

  @HostListener('document:mousedown', ['$event'])
  onOutside(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.open.set(false);
  }
}
