import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * "Bit" - a line-art satellite mascot (the little satellite the KS14NM ground station keeps
 * listening for). Outlined vector drawing that uses the site's ink/surface tokens, so it sits
 * naturally in light and dark mode. Idle: floats, blinks, antenna light pulses, radio waves ripple,
 * thruster flickers, stars twinkle. Hover: waves get excited and Bit does a little tilt.
 */
@Component({
  selector: 'app-mascot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'img', 'aria-label': 'Bit, a line-art satellite mascot' },
  template: `
    <svg viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- twinkling stars -->
      <g class="stars">
        <path class="star s1" d="M24 30 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z" />
        <path class="star s2" d="M206 22 l2 4.5 4.5 2 -4.5 2 -2 4.5 -2 -4.5 -4.5 -2 4.5 -2 z" />
        <path class="star s3" d="M214 150 l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5 -5.5 -5.5 -2.5 5.5 -2.5 z" />
        <circle class="star s2" cx="40" cy="152" r="2.2" />
        <circle class="star s1" cx="176" cy="40" r="1.8" />
      </g>

      <g class="float">
        <g class="craft">
          <!-- radio waves from the antenna -->
          <g class="waves">
            <path class="wave w1" d="M108 22 a16 16 0 0 1 24 0" />
            <path class="wave w2" d="M100 14 a27 27 0 0 1 40 0" />
            <path class="wave w3" d="M92 6 a38 38 0 0 1 56 0" />
          </g>

          <!-- antenna -->
          <path class="line" d="M120 62 V38" />
          <circle class="beacon" cx="120" cy="33" r="6" />

          <!-- struts -->
          <path class="line" d="M80 96 H92 M148 96 H160" />

          <!-- solar panels -->
          <g class="panel">
            <rect class="panel-fill" x="18" y="74" width="62" height="44" rx="5" />
            <path class="grid" d="M38.7 74 V118 M59.3 74 V118 M18 96 H80" />
          </g>
          <g class="panel">
            <rect class="panel-fill" x="160" y="74" width="62" height="44" rx="5" />
            <path class="grid" d="M180.7 74 V118 M201.3 74 V118 M160 96 H222" />
          </g>

          <!-- body -->
          <rect class="body" x="92" y="62" width="56" height="66" rx="12" />
          <path class="trim" d="M92 112 H148" />
          <circle class="bolt" cx="104" cy="120" r="2.2" />
          <circle class="bolt" cx="136" cy="120" r="2.2" />

          <!-- face screen -->
          <rect class="screen" x="101" y="72" width="38" height="32" rx="8" />
          <g class="eyes">
            <path class="eye" d="M112 82 V89" />
            <path class="eye" d="M128 82 V89" />
          </g>
          <path class="smile" d="M113 94 Q120 100 127 94" />
          <circle class="cheek" cx="106.5" cy="95" r="2.6" />
          <circle class="cheek" cx="133.5" cy="95" r="2.6" />

          <!-- thruster + flame -->
          <path class="body" d="M111 128 H129 L125 138 H115 Z" />
          <path class="flame" d="M116 140 Q120 156 124 140 Z" />
        </g>
      </g>
    </svg>
  `,
  styles: `
    :host { display: block; width: 100%; }
    svg { display: block; width: 100%; height: auto; overflow: visible; }

    .line, .body, .panel-fill, .screen, .trim, .grid, .wave {
      stroke: var(--ink);
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .line, .trim, .wave { fill: none; }
    .body { fill: var(--surface); }
    .panel-fill { fill: color-mix(in srgb, var(--theme-blue) 45%, var(--surface)); }
    .grid { fill: none; stroke-width: 2; opacity: 0.55; }
    .screen { fill: #1e2330; }
    .eye { stroke: #7ff0d8; stroke-width: 4; stroke-linecap: round; }
    .smile { fill: none; stroke: #7ff0d8; stroke-width: 3; stroke-linecap: round; }
    .cheek { fill: #f2777a; opacity: 0.85; }
    .bolt { fill: var(--ink); opacity: 0.6; }
    .beacon { fill: var(--accent); stroke: var(--ink); stroke-width: 3; }
    .flame { fill: #ff9b54; stroke: var(--ink); stroke-width: 2.5; stroke-linejoin: round; }
    .wave { stroke: var(--ink-soft); stroke-width: 2.5; }
    .star { fill: var(--ink-soft); }

    /* idle motion */
    .float { animation: float 5s ease-in-out infinite; }
    .craft { transform-origin: 120px 96px; transition: transform 0.5s var(--ease-spring, ease); }
    .beacon { animation: beacon 1.6s ease-in-out infinite; }
    .eyes { transform-box: fill-box; transform-origin: center; animation: blink 4.5s infinite; }
    .flame { transform-box: fill-box; transform-origin: top center; animation: flame 0.35s ease-in-out infinite alternate; }
    .wave { opacity: 0; animation: wave 2.4s ease-out infinite; }
    .w2 { animation-delay: 0.25s; }
    .w3 { animation-delay: 0.5s; }
    .star { transform-box: fill-box; transform-origin: center; animation: twinkle 3s ease-in-out infinite; }
    .s2 { animation-delay: -1s; }
    .s3 { animation-delay: -2s; }

    @keyframes float { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-7px) rotate(-2deg); } }
    @keyframes beacon { 0%, 100% { fill-opacity: 1; } 50% { fill-opacity: 0.35; } }
    @keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
    @keyframes flame { from { transform: scaleY(0.75); } to { transform: scaleY(1.15); } }
    @keyframes wave { 0% { opacity: 0; } 20% { opacity: 1; } 60%, 100% { opacity: 0; } }
    @keyframes twinkle { 0%, 100% { opacity: 0.25; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1); } }

    /* hover: a happy tilt and faster signal */
    :host(:hover) .craft { transform: rotate(-8deg); }
    :host(:hover) .wave { animation-duration: 1.1s; }

    @media (prefers-reduced-motion: reduce) {
      .float, .beacon, .eyes, .flame, .wave, .star { animation: none; }
      .wave { opacity: 1; }
      :host(:hover) .craft { transform: none; }
    }
  `,
})
export class Mascot {}
