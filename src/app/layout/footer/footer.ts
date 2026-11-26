import { Component } from '@angular/core';
import { Icon } from '../../shared/components/icon/icon';
import { SITE_LINKS, SOCIAL_LINKS } from '../../data/links.data';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly currentYear = new Date().getFullYear();
  readonly socials = SOCIAL_LINKS;
  readonly links = SITE_LINKS;

  backToTop(): void {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
}
