import { Component, inject } from '@angular/core';
import { Seo } from '../../shared/services/seo';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/directives/reveal';
import { YearsSincePipe } from '../../shared/pipes/years-since-pipe';
import { Timeline } from '../../shared/components/timeline/timeline';
import { StatCounter } from '../../shared/components/stat-counter/stat-counter';
import { Mascot } from '../../shared/components/mascot/mascot';
import { Signature } from '../../shared/components/signature/signature';
import { CAREER_START_ISO } from '../../data/career';
import { EXPERIENCE } from '../../data/experience.data';
import { SKILLS } from '../../data/skills.data';
import { STATS } from '../../data/stats.data';
import { SITE_LINKS } from '../../data/links.data';

@Component({
  selector: 'app-about',
  imports: [RouterLink, Reveal, YearsSincePipe, Timeline, StatCounter, Mascot, Signature],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  private readonly seo = inject(Seo);

  readonly careerStartIso = CAREER_START_ISO;
  readonly experience = EXPERIENCE;
  readonly skills = SKILLS;
  readonly stats = STATS;
  readonly links = SITE_LINKS;

  constructor() {
    this.seo.set({
      title: "About - Krunal Jethva",
      description: "The story behind Krunal Jethva - a .NET and Angular software engineer who cares about fast, well-architected software.",
      path: '/about',
      type: 'profile',
    });
  }
}
