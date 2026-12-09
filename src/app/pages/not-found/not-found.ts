import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Brand } from '../../shared/components/brand/brand';
import { Mascot } from '../../shared/components/mascot/mascot';
import { NAV_LINKS, SITE_LINKS } from '../../data/links.data';
import { Seo } from '../../shared/services/seo';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Brand, Mascot],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {
  readonly navLinks = NAV_LINKS;
  readonly links = SITE_LINKS;

  menuOpen = signal(false);

  constructor() {
    inject(Seo).set({
      title: 'Page not found - Krunal Jethva',
      description: "This page doesn't exist. Head back to Krunal Jethva's homepage, projects or blog.",
      path: '/404',
      noindex: true,
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
