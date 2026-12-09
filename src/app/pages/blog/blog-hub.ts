import { Component, inject } from '@angular/core';
import { Seo } from '../../shared/services/seo';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Content, FeedItem } from '../../content/content';
import { BLOG_COLLECTIONS } from '../../data/blog.data';
import { Reveal } from '../../shared/directives/reveal';
import { Sketch } from '../../shared/components/sketch/sketch';

interface YearGroup {
  year: string;
  posts: FeedItem[];
}

@Component({
  selector: 'app-blog-hub',
  imports: [RouterLink, DatePipe, Reveal, Sketch],
  template: `
    <header class="hero doodle-hero">
      <div>
        <h1>Blog</h1>
        <p class="hero-description">
          Where I write things down: algorithms I'm learning, a satellite ground station I'm building,
          and whatever else is worth a note.
        </p>
      </div>
      <div class="hero-doodle" aria-hidden="true">
        <app-sketch name="notebook" />
        <span class="hand">notes to future me</span>
      </div>
    </header>

    <section class="section-index">
      <div class="heading reveal" appReveal><h2>Series</h2></div>
      <div class="cards">
        @for (c of collections; track c.id; let i = $index) {
          <a class="card card-highlight reveal" [appReveal]="i" [routerLink]="c.route">
            <span class="card-top">
              <span class="card-title">{{ c.title }}</span>
              <span class="chip"><span class="chip-highlight">{{ count(c.id) }}</span></span>
            </span>
            <p>{{ c.tagline }}</p>
            <span class="hand card-note" aria-hidden="true">{{ c.note }}</span>
          </a>
        }
      </div>
    </section>

    @for (group of years; track group.year) {
      <section class="year">
        <h2 class="year-title">
          {{ group.year }}
          <span class="chip"><span class="chip-highlight">{{ group.posts.length }}</span> {{ group.posts.length === 1 ? 'post' : 'posts' }}</span>
        </h2>
        <div class="posts">
          @for (p of group.posts; track p.route; let i = $index) {
            <a class="post reveal" [appReveal]="i" [routerLink]="p.route">
              <span class="post-name">{{ p.title }}</span>
              <time [attr.datetime]="p.date">{{ p.date | date: 'MMM d' : 'UTC' }}</time>
            </a>
          }
        </div>
      </section>
    }

    @if (notes.length) {
      <section class="year">
        <h2 class="year-title">
          DSA notes
          <span class="chip"><span class="chip-highlight">{{ notes.length }}</span> notes</span>
        </h2>
        <div class="posts">
          @for (p of notes; track p.route; let i = $index) {
            <a class="post reveal" [appReveal]="i" [routerLink]="p.route">
              <span class="post-name">{{ p.title }}</span>
              <span class="post-meta-right">{{ p.difficulty }}</span>
            </a>
          }
        </div>
      </section>
    }
  `,
  styles: `
    .card-note { align-self: flex-end; margin-top: 0.35rem; font-size: 1.2rem; transform: rotate(-3deg); transition: color var(--transition), transform 0.3s var(--ease-spring); }
    a.card-highlight:hover .card-note { color: var(--accent); transform: rotate(-1deg) translateX(-3px); }
    .year { margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border); }
    .year:last-of-type { border-bottom: 0; }
    .year-title { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
  `,
})
export class BlogHub {
  private readonly content = inject(Content);
  private readonly seo = inject(Seo);
  readonly collections = BLOG_COLLECTIONS;
  readonly notes = this.content.problems;

  /** Dated posts (ground + journal) grouped by year, newest first. */
  readonly years: YearGroup[] = (() => {
    const dated = this.content.latestFeed(Number.MAX_SAFE_INTEGER).filter((p) => p.date);
    const groups = new Map<string, FeedItem[]>();
    for (const p of dated) {
      const year = p.date.slice(0, 4);
      groups.set(year, [...(groups.get(year) ?? []), p]);
    }
    return [...groups.entries()].map(([year, posts]) => ({ year, posts }));
  })();

  constructor() {
    this.seo.set({
      title: "Blog - Krunal Jethva",
      description: "Krunal Jethva's blog - DSA notes, a DIY TinyGS ground station, and a running journal.",
      path: '/blog',
    });
  }

  count(id: string): number {
    if (id === 'dsa') return this.content.problems.length;
    if (id === 'ground') return this.content.groundPosts.length;
    if (id === 'journal') return this.content.journalPosts.length;
    return 0;
  }
}
