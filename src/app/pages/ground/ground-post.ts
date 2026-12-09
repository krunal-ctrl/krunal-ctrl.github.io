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
  selector: 'app-ground-post',
  imports: [RouterLink, ContentLinks, Reveal, Signature],
  template: `
    @if (post(); as p) {
      <article class="wrap post">
        <div class="post-head reveal" appReveal>
          <a class="post-back" routerLink="/blog/ground">← Ground station</a>
          @if (p.category) { <p class="eyebrow">{{ p.category }}</p> }
          <h1 class="post-title">{{ p.title }}</h1>
          <div class="meta-card">
            @if (p.frequency) { <div><dt>Frequency</dt><dd>{{ p.frequency }}</dd></div> }
            @if (p.norad_id) { <div><dt>NORAD</dt><dd>{{ p.norad_id }}</dd></div> }
            @if (p.experiment_id) { <div><dt>Experiment</dt><dd>{{ p.experiment_id }}</dd></div> }
            @if (p.date) { <div><dt>Logged</dt><dd>{{ p.date }}</dd></div> }
          </div>
        </div>
        <div class="prose" appContentLinks [innerHTML]="p.html"></div>
        <p class="sign-off reveal" appReveal>Thanks for reading <span aria-hidden="true">—</span> <app-signature style="--draw-delay: 0.3s" /></p>
      </article>
    } @else {
      <section class="wrap post"><p>Post not found. <a routerLink="/blog/ground">Back to ground station</a>.</p></section>
    }
  `,
})
export class GroundPost {
  private readonly content = inject(Content);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(Seo);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    requireSync: true,
  });
  readonly post = computed(() => this.content.groundPost(this.slug()));

  constructor() {
    effect(() => {
      const p = this.post();
      if (p) {
        this.seo.set({
          title: `${p.title} · KS14NM Ground Station - Krunal Jethva`,
          description: p.excerpt,
          path: p.route,
          type: 'article',
          image: p.cover || undefined,
          publishedTime: p.date || undefined,
          jsonLd: [articleSchema({ title: p.title, description: p.excerpt, path: p.route, date: p.date, keywords: p.keywords ? p.keywords.split(',').map((k) => k.trim()) : [] })],
        });
      }
    });
  }
}
