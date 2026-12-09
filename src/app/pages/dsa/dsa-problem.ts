import { Component, computed, effect, inject } from '@angular/core';
import { Seo, articleSchema } from '../../shared/services/seo';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Content } from '../../content/content';
import { ContentLinks } from '../../shared/directives/content-links';
import { Reveal } from '../../shared/directives/reveal';
import { Signature } from '../../shared/components/signature/signature';
import { slugify } from '../../shared/util/slug';

@Component({
  selector: 'app-dsa-problem',
  imports: [RouterLink, ContentLinks, Reveal, Signature],
  template: `
    @if (problem(); as p) {
      <article class="wrap post">
        <div class="post-head reveal" appReveal>
          <a class="post-back" routerLink="/blog/dsa">← DSA notes</a>
          <h1 class="post-title">{{ p.title }}</h1>
          <div class="post-meta">
            @if (p.difficulty) {
              <span class="difficulty" [class]="'d-' + p.difficulty.toLowerCase()">{{ p.difficulty }}</span>
            }
            @for (t of p.pattern; track t) { <a class="chip" [routerLink]="patternRoute(t)">{{ t }}</a> }
            @for (t of p.topic; track t) { <a class="chip chip-topic" [routerLink]="topicRoute(t)">{{ t }}</a> }
          </div>
        </div>
        <div class="prose" appContentLinks [innerHTML]="p.html"></div>
        <p class="sign-off reveal" appReveal>Thanks for reading <span aria-hidden="true">—</span> <app-signature style="--draw-delay: 0.3s" /></p>
      </article>
    } @else {
      <section class="wrap post">
        <p>Problem not found. <a routerLink="/blog/dsa">Back to DSA notes</a>.</p>
      </section>
    }
  `,
})
export class DsaProblem {
  private readonly content = inject(Content);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(Seo);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    requireSync: true,
  });
  readonly problem = computed(() => this.content.problem(this.slug()));

  constructor() {
    effect(() => {
      const p = this.problem();
      if (p) {
        const description = describeProblem(p);
        this.seo.set({
          title: `${p.title} · DSA Notes - Krunal Jethva`,
          description,
          path: p.route,
          type: 'article',
          jsonLd: [articleSchema({ title: p.title, description, path: p.route, keywords: [...p.pattern, ...p.topic] })],
        });
      }
    });
  }

  patternRoute(name: string) {
    return `/blog/dsa/patterns/${slugify(name)}`;
  }
  topicRoute(name: string) {
    return `/blog/dsa/topics/${slugify(name)}`;
  }
}

/**
 * Search-result description for a problem note, built from its metadata (the markdown excerpt starts
 * with "Link https://leetcode..." headings, which reads badly in Google).
 */
function describeProblem(p: { title: string; difficulty: string; pattern: string[] }): string {
  const level = p.difficulty ? ` (${p.difficulty})` : '';
  const how = p.pattern.length
    ? ` solved with ${p.pattern.map((x) => x.replace(/-/g, ' ').toLowerCase()).join(' and ')}`
    : ' explained';
  return `LeetCode ${p.title}${level}${how}: the idea, the code, time and space complexity, and a hand-drawn sketch. DSA notes by Krunal Jethva.`;
}
