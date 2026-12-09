import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/directives/reveal';
import { Icon, IconName } from '../../shared/components/icon/icon';
import { Mascot } from '../../shared/components/mascot/mascot';
import { Sketch } from '../../shared/components/sketch/sketch';
import { Signature } from '../../shared/components/signature/signature';
import { YearsSincePipe } from '../../shared/pipes/years-since-pipe';
import { Content } from '../../content/content';
import { CAREER_START_ISO } from '../../data/career';
import { EXPERIENCE } from '../../data/experience.data';
import { FEATURED_PROJECTS, PROJECTS } from '../../data/projects.data';
import { BLOG_COLLECTIONS } from '../../data/blog.data';
import { SITE_LINKS } from '../../data/links.data';
import { BIT_LAUNCH_LINE, BIT_LINES, BIT_RETURN_LINE } from '../../data/bit.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DatePipe, Reveal, Icon, YearsSincePipe, Mascot, Sketch, Signature],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly meta = inject(Meta);
  private readonly content = inject(Content);

  readonly careerStartIso = CAREER_START_ISO;
  /** Most recent role (timeline's "now" entry). */
  readonly current = EXPERIENCE[0];
  /** Earliest role (timeline's first job). */
  readonly tark = EXPERIENCE[EXPERIENCE.length - 1];
  readonly featuredProjects = FEATURED_PROJECTS;
  readonly projectCount = PROJECTS.length;
  readonly collections = BLOG_COLLECTIONS;
  readonly latest = this.content.latestFeed(5);
  readonly postCount =
    this.content.problems.length + this.content.groundPosts.length + this.content.journalPosts.length;
  readonly links = SITE_LINKS;

  /** What Bit is saying; null = the default intro (with the ground-station link). */
  readonly bitLine = signal<string | null>(null);

  constructor() {
    this.meta.updateTag({
      name: 'description',
      content: 'Krunal Jethva is a software engineer building fast, reliable enterprise apps with .NET and Angular.',
    });
    this.meta.updateTag({ property: 'og:title', content: 'Krunal Jethva - .NET & Angular Software Engineer' });
    this.meta.updateTag({
      property: 'og:description',
      content: 'Software engineer building fast, reliable enterprise apps with .NET and Angular.',
    });
    this.meta.updateTag({ property: 'og:image', content: 'img/og.png' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }

  count(id: string): number {
    if (id === 'dsa') return this.content.problems.length;
    if (id === 'ground') return this.content.groundPosts.length;
    return this.content.journalPosts.length;
  }

  iconFor(label: string): IconName {
    if (label === 'Ground Station') return 'satellite';
    if (label === 'DSA') return 'code';
    return 'notebook';
  }

  /** Bit was clicked: say a random line, never the same one twice in a row. */
  sayNext(): void {
    const current = this.bitLine();
    const pool = BIT_LINES.filter((l) => l !== current);
    this.bitLine.set(pool[Math.floor(Math.random() * pool.length)]);
  }

  /** Bit's five-click launch easter egg: lift-off... */
  sayLaunch(): void {
    this.bitLine.set(BIT_LAUNCH_LINE);
  }

  /** ...and back in place. */
  sayLanded(): void {
    this.bitLine.set(BIT_RETURN_LINE);
  }
}
