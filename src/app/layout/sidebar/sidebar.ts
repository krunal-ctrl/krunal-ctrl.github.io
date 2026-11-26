import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Brand } from '../../shared/components/brand/brand';
import { Icon } from '../../shared/components/icon/icon';
import { ColorPicker } from '../../shared/components/color-picker/color-picker';
import { Theme } from '../../shared/services/theme';
import { NAV_LINKS, SITE_LINKS, SOCIAL_LINKS } from '../../data/links.data';

/** Desktop (>=1020px) left sidebar: title + theme controls, short bio, nav, socials, sub-links. */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, Brand, Icon, ColorPicker],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly theme = inject(Theme);
  readonly navLinks = NAV_LINKS;
  readonly socials = SOCIAL_LINKS;
  readonly links = SITE_LINKS;
}
