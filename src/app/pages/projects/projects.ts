import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Reveal } from '../../shared/directives/reveal';
import { Sketch } from '../../shared/components/sketch/sketch';
import { PROJECTS } from '../../data/projects.data';
import { SITE_LINKS } from '../../data/links.data';

@Component({
  selector: 'app-projects',
  imports: [Reveal, Sketch],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly meta = inject(Meta);

  readonly links = SITE_LINKS;
  /** Impact-ranked (see projects.data.ts). */
  readonly projects = PROJECTS;

  constructor() {
    this.meta.updateTag({
      name: 'description',
      content: 'Selected projects by Krunal Jethva - .NET microservices, Angular apps, distributed systems and more.',
    });
  }

  /** Zero-padded index, e.g. 01. */
  pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
