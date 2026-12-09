import { Component, inject } from '@angular/core';
import { Seo } from '../../shared/services/seo';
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
  private readonly seo = inject(Seo);

  readonly links = SITE_LINKS;
  /** Impact-ranked (see projects.data.ts). */
  readonly projects = PROJECTS;

  constructor() {
    this.seo.set({
      title: "Projects - Krunal Jethva",
      description: "Selected projects by Krunal Jethva - .NET microservices, Angular apps, distributed systems and more.",
      path: '/projects',
    });
  }

  /** Zero-padded index, e.g. 01. */
  pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
