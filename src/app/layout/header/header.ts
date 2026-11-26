import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Brand } from '../../shared/components/brand/brand';
import { Icon } from '../../shared/components/icon/icon';
import { ColorPicker } from '../../shared/components/color-picker/color-picker';
import { NAV_LINKS } from '../../data/links.data';
import { Theme } from '../../shared/services/theme';

/** Top navbar shown below 1020px (the sidebar takes over above that). Inline links from 800px, full-screen menu below. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Brand, Icon, ColorPicker],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly navLinks = NAV_LINKS;
  readonly theme = inject(Theme);
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
