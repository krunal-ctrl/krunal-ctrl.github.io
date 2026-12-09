import { Component, computed, effect, inject } from '@angular/core';
import { Seo, articleSchema } from '../../shared/services/seo';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Content } from '../../content/content';
import { ContentLinks } from '../../shared/directives/content-links';
import { Reveal } from '../../shared/directives/reveal';
import { Signature } from '../../shared/components/signature/signature';

@Component({
  selector: 'app-journal-post',
  imports: [RouterLink, ContentLinks, Reveal, Signature],
  template: `
    @if (post(); as p) {
      <article class="wrap post">
        <div class="post-head reveal" appReveal>
          <a class="post-back" routerLink="/blog/journal">← Journal</a>
          <div class="post-meta">
            @if (p.series) { <span class="chip chip-sm">{{ p.series }}</span> }
            @if (p.date) { <span class="post-date">{{ p.date }}</span> }
          </div>
          <h1 class="post-title">{{ p.title }}</h1>
        </div>
        <div class="prose" appContentLinks [innerHTML]="p.html"></div>
        <p class="sign-off reveal" appReveal>Thanks for reading <span aria-hidden="true">—</span> <app-signature style="--draw-delay: 0.3s" /></p>
      </article>
    } @else {
      <section class="wrap post"><p>Entry not found. <a routerLink="/blog/journal">Back to journal</a>.</p></section>
    }
  `,
})
export class JournalPost {
  private readonly content = inject(Content);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(Seo);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    requireSync: true,
  });
  readonly post = computed(() => this.content.journalPost(this.slug()));

  constructor() {
    effect(() => {
      const p = this.post();
      if (p) {
        this.seo.set({
          title: `${p.title} · Journal - Krunal Jethva`,
          description: p.excerpt,
          path: p.route,
          type: 'article',
          publishedTime: p.date || undefined,
          jsonLd: [articleSchema({ title: p.title, description: p.excerpt, path: p.route, date: p.date, keywords: p.tags })],
        });
      }
    });
  }
}
