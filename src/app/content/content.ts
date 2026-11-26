import { Injectable } from '@angular/core';
import indexData from './content.index.json';
import { ContentIndex } from './content.model';
import { slugify } from '../shared/util/slug';

const DATA = indexData as unknown as ContentIndex;

/** One row in a cross-series "latest writing" list. `date` is ISO (YYYY-MM-DD) or empty. */
export interface FeedItem {
  title: string;
  route: string;
  date: string;
  label: string;
}

/** Read-only accessor over the build-time content index (see scripts/build-content.mjs). */
@Injectable({ providedIn: 'root' })
export class Content {
  readonly dsaIndex = DATA.dsa.index;
  readonly problems = DATA.dsa.problems;
  readonly topics = DATA.dsa.topics;
  readonly patterns = DATA.dsa.patterns;
  readonly groundPosts = DATA.ground.posts;
  readonly journalPosts = DATA.journal.posts;

  /** Dated posts (ground + journal), newest first, topped up with undated DSA notes. */
  latestFeed(limit: number): FeedItem[] {
    const dated: FeedItem[] = [
      ...this.groundPosts.map((p) => ({ title: p.title, route: p.route, date: p.date, label: 'Ground Station' })),
      ...this.journalPosts.map((p) => ({ title: p.title, route: p.route, date: p.date, label: p.series || 'Journal' })),
    ].sort((a, b) => (a.date < b.date ? 1 : -1));
    const notes: FeedItem[] = this.problems.map((p) => ({ title: p.title, route: p.route, date: '', label: 'DSA' }));
    return [...dated, ...notes].slice(0, limit);
  }

  problem(slug: string) {
    return this.problems.find((p) => p.slug === slug);
  }
  topic(slug: string) {
    return this.topics.find((t) => t.slug === slug);
  }
  pattern(slug: string) {
    return this.patterns.find((p) => p.slug === slug);
  }
  groundPost(slug: string) {
    return this.groundPosts.find((p) => p.slug === slug);
  }
  journalPost(slug: string) {
    return this.journalPosts.find((p) => p.slug === slug);
  }

  problemsByTopic(slug: string) {
    return this.problems.filter((p) => p.topic.some((t) => slugify(t) === slug));
  }
  problemsByPattern(slug: string) {
    return this.problems.filter((p) => p.pattern.some((t) => slugify(t) === slug));
  }
}
