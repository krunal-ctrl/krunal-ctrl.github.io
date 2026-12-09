import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { Brand } from '../../shared/components/brand/brand';
import { Icon } from '../../shared/components/icon/icon';
import { ColorPicker } from '../../shared/components/color-picker/color-picker';
import { Sketch } from '../../shared/components/sketch/sketch';
import { Theme } from '../../shared/services/theme';
import { NAV_LINKS, SITE_LINKS, SOCIAL_LINKS } from '../../data/links.data';

/** Desktop (>=1020px) left sidebar: title + theme controls, short bio, nav, socials, sub-links. */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, Brand, Icon, ColorPicker, Sketch],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  private readonly router = inject(Router);

  readonly theme = inject(Theme);
  readonly navLinks = NAV_LINKS;
  readonly socials = SOCIAL_LINKS;
  readonly links = SITE_LINKS;

  /** True on the home page - the handwritten "my work!" note beside Projects only shows there. */
  readonly isHome = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => this.pathOf(e.urlAfterRedirects) === '/'),
    ),
    { initialValue: this.pathOf(this.router.url) === '/' },
  );

  private pathOf(url: string): string {
    return url.split(/[?#]/)[0] || '/';
  }
}
