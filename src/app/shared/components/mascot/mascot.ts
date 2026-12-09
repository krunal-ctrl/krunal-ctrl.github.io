import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  WritableSignal,
  afterNextRender,
  effect,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Theme } from '../../services/theme';
import { prefersReducedMotion } from '../../util/motion-prefs';

export type BitMood = 'happy' | 'wave' | 'confused';

/** Clicks within this window count toward the launch easter egg. */
const LAUNCH_CLICKS = 5;
const LAUNCH_WINDOW_MS = 1800;
/** Length of the launch animation (keep in sync with the 9s keyframes below). */
const LAUNCH_MS = 9000;
/** How far (in SVG units) the eyes may drift toward the cursor. */
const LOOK_MAX_X = 2.6;
const LOOK_MAX_Y = 2;

/**
 * "Bit" - a line-art satellite mascot (the little satellite the KS14NM ground station keeps
 * listening for). Outlined vector drawing in the site's ink/surface tokens.
 *
 * Idle: floats, blinks, antenna light pulses, radio waves ripple, thruster flickers, stars twinkle.
 * Mood (per page): happy (Home), wave (About - the antenna waves), confused (404 - squint, wavy mouth, "?").
 * Reactions: eyes follow the cursor; dark mode -> sleepy for a moment (+ panels dim while dark);
 * light mode -> panels glint; new accent colour -> happy wiggle.
 * Interaction (when `interactive`): click/Enter/Space emits `poke` (Home swaps the speech bubble);
 * five quick pokes launch Bit (ignition, lift-off with an exhaust streak, a while away, gentle
 * return) and emit `launched` / `landed`. Pokes are ignored while Bit is away.
 * All motion is skipped for reduced-motion visitors.
 */
@Component({
  selector: 'app-mascot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.role]': "interactive ? 'button' : 'img'",
    '[attr.tabindex]': 'interactive ? 0 : null',
    '[attr.aria-label]': "interactive ? 'Bit, a satellite mascot. Click to hear what it says.' : 'Bit, a line-art satellite mascot'",
    '[attr.data-mood]': 'mood',
    '[class.interactive]': 'interactive',
    '[class.blip]': 'blip()',
    '[class.sleepy]': 'sleepy()',
    '[class.glint]': 'glint()',
    '[class.wiggle]': 'wiggle()',
    '[class.launch]': 'launching()',
    '(click)': 'poke()',
    '(keydown.enter)': 'poke(); $event.preventDefault()',
    '(keydown.space)': 'poke(); $event.preventDefault()',
  },
  template: `
    <svg viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="bit-panels">
          <rect x="18" y="74" width="62" height="44" rx="5" />
          <rect x="160" y="74" width="62" height="44" rx="5" />
        </clipPath>
        <!-- shadow strip on the body's right side, kept inside the rounded corners -->
        <clipPath id="bit-shade"><rect x="137.5" y="71" width="9.5" height="48" /></clipPath>
      </defs>

      <!-- twinkling stars -->
      <g class="stars">
        <path class="star s1" d="M24 30 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z" />
        <path class="star s2" d="M206 22 l2 4.5 4.5 2 -4.5 2 -2 4.5 -2 -4.5 -4.5 -2 4.5 -2 z" />
        <path class="star s3" d="M214 150 l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5 -5.5 -5.5 -2.5 5.5 -2.5 z" />
        <circle class="star s2" cx="40" cy="152" r="2.2" />
        <circle class="star s1" cx="176" cy="40" r="1.8" />
      </g>

      <!-- launch trail (easter egg): fire left behind at the launch spot, cooling into smoke -->
      <g class="trail">
          <!-- ignition: flames splay out sideways from the nozzle -->
          <g transform="translate(104.0 148.0) rotate(55) scale(1.20)"><g class="ember" style="--d: 0.20s"><path class="ember-outer" d="M0 -9 C5 -8 8 -3 6 3 C5 6 3 8 1 15 C0 11 -2 9 -4 7 C-6 4 -8 0 -6 -4 C-5 -7 -3 -9 0 -9 Z" /><path class="ember-core" d="M0 -6 C3 -5 4 -2 3 2 C2 5 1 7 0 10 C-1 7 -2 5 -3 2 C-4 -2 -3 -5 0 -6 Z" /></g></g>
          <g transform="translate(136.0 148.0) rotate(-55) scale(1.20)"><g class="ember" style="--d: 0.32s"><path class="ember-outer" d="M0 -9 C5 -8 8 -3 6 3 C5 6 3 8 1 15 C0 11 -2 9 -4 7 C-6 4 -8 0 -6 -4 C-5 -7 -3 -9 0 -9 Z" /><path class="ember-core" d="M0 -6 C3 -5 4 -2 3 2 C2 5 1 7 0 10 C-1 7 -2 5 -3 2 C-4 -2 -3 -5 0 -6 Z" /></g></g>
          <g transform="translate(99.0 151.0) rotate(72) scale(0.90)"><g class="ember" style="--d: 0.48s"><path class="ember-outer" d="M0 -9 C5 -8 8 -3 6 3 C5 6 3 8 1 15 C0 11 -2 9 -4 7 C-6 4 -8 0 -6 -4 C-5 -7 -3 -9 0 -9 Z" /><path class="ember-core" d="M0 -6 C3 -5 4 -2 3 2 C2 5 1 7 0 10 C-1 7 -2 5 -3 2 C-4 -2 -3 -5 0 -6 Z" /></g></g>
          <g transform="translate(141.0 151.0) rotate(-72) scale(0.90)"><g class="ember" style="--d: 0.60s"><path class="ember-outer" d="M0 -9 C5 -8 8 -3 6 3 C5 6 3 8 1 15 C0 11 -2 9 -4 7 C-6 4 -8 0 -6 -4 C-5 -7 -3 -9 0 -9 Z" /><path class="ember-core" d="M0 -6 C3 -5 4 -2 3 2 C2 5 1 7 0 10 C-1 7 -2 5 -3 2 C-4 -2 -3 -5 0 -6 Z" /></g></g>
          <g transform="translate(110.0 150.0) rotate(30) scale(1.00)"><g class="ember" style="--d: 0.70s"><path class="ember-outer" d="M0 -9 C5 -8 8 -3 6 3 C5 6 3 8 1 15 C0 11 -2 9 -4 7 C-6 4 -8 0 -6 -4 C-5 -7 -3 -9 0 -9 Z" /><path class="ember-core" d="M0 -6 C3 -5 4 -2 3 2 C2 5 1 7 0 10 C-1 7 -2 5 -3 2 C-4 -2 -3 -5 0 -6 Z" /></g></g>
          <g transform="translate(130.0 150.0) rotate(-30) scale(1.00)"><g class="ember" style="--d: 0.78s"><path class="ember-outer" d="M0 -9 C5 -8 8 -3 6 3 C5 6 3 8 1 15 C0 11 -2 9 -4 7 C-6 4 -8 0 -6 -4 C-5 -7 -3 -9 0 -9 Z" /><path class="ember-core" d="M0 -6 C3 -5 4 -2 3 2 C2 5 1 7 0 10 C-1 7 -2 5 -3 2 C-4 -2 -3 -5 0 -6 Z" /></g></g>
          <!-- climb: one straight exhaust streak drawn behind Bit, in sync with its ascent -->
          <path class="streak-smoke" pathLength="1" d="M120 146 L150 -480" />
          <path class="streak-fire" pathLength="1" d="M120 146 L150 -480" />
      </g>

      <g class="float">
        <g class="craft">
          <!-- antenna (waves in the 'wave' mood) -->
          <g class="antenna">
            <g class="waves">
              <path class="wave w1" d="M108 22 a16 16 0 0 1 24 0" />
              <path class="wave w2" d="M100 14 a27 27 0 0 1 40 0" />
              <path class="wave w3" d="M92 6 a38 38 0 0 1 56 0" />
            </g>
            <path class="line" d="M120 62 V38" />
            <circle class="beacon" cx="120" cy="33" r="6" />
          </g>

          @if (mood === 'confused') {
            <path class="question" d="M152 22 c0 -9 13 -9 13 -1 c0 6 -7 6 -7 12 M158 41 l0 0.5" />
          }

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
          <!-- light-mode glint sweeping across the panels -->
          <g clip-path="url(#bit-panels)">
            <g transform="skewX(-20)"><rect class="sheen" x="-40" y="60" width="16" height="80" /></g>
          </g>

          <!-- body -->
          <rect class="body" x="92" y="62" width="56" height="66" rx="12" />
          <!-- light pen hatching on the shadow side: depth without gradients -->
          <g clip-path="url(#bit-shade)"><path class="hatch" d="M118 128 L132 62 M122 128 L136 62 M126 128 L140 62 M130 128 L144 62 M134 128 L148 62 M138 128 L152 62 M142 128 L156 62 M146 128 L160 62 M150 128 L164 62 M154 128 L168 62 M158 128 L172 62" /></g>
          <path class="trim" d="M92 112 H148" />
          <circle class="bolt" cx="104" cy="120" r="2.2" />
          <circle class="bolt" cx="136" cy="120" r="2.2" />

          <!-- face screen; the inner group drifts toward the cursor -->
          <rect class="screen" x="101" y="72" width="38" height="32" rx="8" />
          <g #look class="look">
            @if (mood === 'confused') {
              <path class="eye" d="M112 82 V89" />
              <path class="eye" d="M125 86 H131" />
              <path class="smile" d="M113 96 q3.5 -3 7 0 t7 0" />
            } @else {
              <g class="eyes">
                <path class="eye" d="M112 82 V89" />
                <path class="eye" d="M128 82 V89" />
              </g>
              <path class="smile" d="M113 94 Q120 100 127 94" />
            }
          </g>
          <circle class="cheek" cx="106.5" cy="95" r="2.6" />
          <circle class="cheek" cx="133.5" cy="95" r="2.6" />

          <!-- thruster + flame -->
          <path class="body" d="M111 128 H129 L125 138 H115 Z" />
          <path class="hatch" d="M122.4 129.8 L126.6 132 M121.4 132.6 L125.4 134.8 M120.4 135.4 L124 137.2" />
          <g class="flame">
            <path class="flame-outer" d="M113.4 139 C113 144 115 147 114.4 150 C116 149.6 116.8 152 116.6 155 C118 154 119 157 120 162 C121 157 122 154 123.4 155 C123.2 152 124 149.6 125.6 150 C125 147 127 144 126.6 139 Z" />
            <path class="flame-mid" d="M115.2 139.4 C115 144 116.6 147 116.4 150 C117.6 149.8 118.6 152.5 120 156 C121.4 152.5 122.4 149.8 123.6 150 C123.4 147 125 144 124.8 139.4 Z" />
            <path class="flame-core" d="M117.2 139.6 C117.2 143 118.4 146 120 150 C121.6 146 122.8 143 122.8 139.6 Z" />
          </g>
          <!-- launch: big flickering engine plume (outer / mid / hot core) -->
          <g class="plume">
            <path class="plume-outer" d="M108 139 C107 150 111 158 109 166 C113 164 114 170 113 178 C116 175 118 182 120 196 C122 182 124 175 127 178 C126 170 127 164 131 166 C129 158 133 150 132 139 Z" />
            <path class="plume-mid" d="M111.5 139.5 C111 150 114 158 113.5 166 C116 165 117.6 172 120 182 C122.4 172 124 165 126.5 166 C126 158 129 150 128.5 139.5 Z" />
            <path class="plume-core" d="M115 140 C115 148 117 154 120 164 C123 154 125 148 125 140 Z" />
          </g>
        </g>
      </g>
    </svg>
  `,
  styles: `
    :host { display: block; width: 100%; outline: none; -webkit-tap-highlight-color: transparent; }
    :host(.interactive) { cursor: pointer; }
    :host(.interactive:focus-visible) svg { outline: 2px dashed var(--accent); outline-offset: 6px; border-radius: 12px; }
    svg { display: block; width: 100%; height: auto; overflow: visible; }

    .line, .body, .panel-fill, .screen, .trim, .grid, .wave, .question {
      stroke: var(--ink);
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .line, .trim, .wave, .question { fill: none; }
    .body { fill: var(--surface); }
    .panel-fill { fill: color-mix(in srgb, var(--theme-blue) 45%, var(--surface)); transition: opacity 0.6s ease; }
    .grid { fill: none; stroke-width: 2; opacity: 0.55; }
    .screen { fill: #1e2330; }
    .eye { stroke: #7ff0d8; stroke-width: 4; stroke-linecap: round; fill: none; }
    .smile { fill: none; stroke: #7ff0d8; stroke-width: 3; stroke-linecap: round; }
    .cheek { fill: #f2777a; opacity: 0.85; }
    .bolt { fill: var(--ink); opacity: 0.6; }
    .beacon { fill: var(--accent); stroke: var(--ink); stroke-width: 3; transition: fill 0.4s ease; }
    .flame-outer { fill: #ff6a3d; stroke: var(--ink); stroke-width: 1.8; stroke-linejoin: round; }
    .flame-mid { fill: #ff9b54; }
    .flame-core { fill: #ffe2a8; }
    .flame path { transform-box: fill-box; transform-origin: center top; }
    .flame-outer { animation: flicker 0.13s ease-in-out infinite alternate; }
    .flame-mid { animation: flicker 0.1s ease-in-out infinite alternate-reverse; }
    .flame-core { animation: flicker 0.08s ease-in-out infinite alternate; }
    .wave { stroke: var(--ink-soft); stroke-width: 2.5; }
    .star { fill: var(--ink-soft); }
    .question { stroke: var(--accent); stroke-width: 3.2; animation: bob-q 2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .hatch { fill: none; stroke: var(--ink); stroke-width: 1.1; stroke-linecap: round; opacity: 0.32; }
    .sheen { fill: #fff; opacity: 0; }
    .look { transition: transform 0.25s ease-out; }

    /* dark mode: panels dim (night side of the orbit) */
    :host-context([data-theme='dark']) .panel-fill { opacity: 0.72; }
    :host-context([data-theme='dark']) .hatch { opacity: 0.2; }

    /* idle motion */
    .float { animation: float 5s ease-in-out infinite; }
    .craft { transform-origin: 120px 96px; transition: transform 0.5s var(--ease-spring, ease); }
    .beacon { animation: beacon 1.6s ease-in-out infinite; }
    .eyes { transform-box: fill-box; transform-origin: center; animation: blink 4.5s infinite; transition: transform 0.3s ease; }
    .flame { transform-box: fill-box; transform-origin: top center; animation: flame 0.35s ease-in-out infinite alternate; }
    .wave { opacity: 0; animation: wave 2.4s ease-out infinite; }
    .w2 { animation-delay: 0.25s; }
    .w3 { animation-delay: 0.5s; }
    .star { transform-box: fill-box; transform-origin: center; animation: twinkle 3s ease-in-out infinite; }
    .s2 { animation-delay: -1s; }
    .s3 { animation-delay: -2s; }
    .antenna { transform-origin: 120px 62px; }

    @keyframes float { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-7px) rotate(-2deg); } }
    @keyframes beacon { 0%, 100% { fill-opacity: 1; } 50% { fill-opacity: 0.35; } }
    @keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
    @keyframes flame { from { transform: scaleY(0.75); } to { transform: scaleY(1.15); } }
    @keyframes wave { 0% { opacity: 0; } 20% { opacity: 1; } 60%, 100% { opacity: 0; } }
    @keyframes twinkle { 0%, 100% { opacity: 0.25; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1); } }
    @keyframes bob-q { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-3px) rotate(8deg); } }

    /* mood: wave (About) - the antenna waves hello */
    :host([data-mood='wave']) .antenna { animation: antenna-wave 1.8s ease-in-out infinite; }
    @keyframes antenna-wave { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-14deg); } 75% { transform: rotate(14deg); } }

    /* hover: a happy tilt and faster signal */
    :host(:hover) .craft { transform: rotate(-8deg); }
    :host(:hover) .wave { animation-duration: 1.1s; }

    /* poke: antenna blip */
    :host(.blip) .beacon { animation: blip 0.45s ease-out; }
    :host(.blip) .wave { animation-duration: 0.6s; }
    @keyframes blip { 0% { transform: scale(1); } 40% { transform: scale(1.6); fill-opacity: 1; } 100% { transform: scale(1); } }
    .beacon { transform-box: fill-box; transform-origin: center; }

    /* dark mode switched on: sleepy eyes for a moment */
    :host(.sleepy) .eyes { animation: none; transform: scaleY(0.25); }
    :host(.sleepy) .smile { opacity: 0.6; }

    /* light mode switched on: sheen sweeps the solar panels */
    :host(.glint) .sheen { animation: sheen 0.9s ease-out; }
    @keyframes sheen { 0% { opacity: 0.7; transform: translateX(0); } 100% { opacity: 0.7; transform: translateX(300px); } }

    /* accent colour changed: happy wiggle */
    :host(.wiggle) .craft { animation: wiggle 0.6s ease-in-out; }
    @keyframes wiggle { 0%, 100% { transform: rotate(0); } 20% { transform: rotate(-10deg); } 45% { transform: rotate(9deg); } 70% { transform: rotate(-5deg); } }

    /* easter egg: five quick clicks -> ignition, lift-off with a trail, a while in orbit, gentle return.
       9s total: 0-0.9s rumble | 0.9-2.1s lift-off | 2.1-6.6s away | 6.6-9s descend + settle */
    :host(.launch) .float { animation: launch 9s linear both; }
    :host(.launch) .flame { animation: flame-launch 9s linear both; opacity: 0; }
    :host(.launch) .craft { transition: none; transform: none; }
    @keyframes launch {
      0% { transform: translate(0, 0); opacity: 1; }
      2% { transform: translate(-1.6px, 0.5px); }
      4% { transform: translate(1.6px, -0.5px); }
      6% { transform: translate(-1.8px, 0.6px); }
      8% { transform: translate(1.8px, 0); }
      10% { transform: translate(0, 3px); animation-timing-function: cubic-bezier(0.55, 0, 0.9, 0.45); }
      23% { transform: translate(30px, -620px) rotate(-5deg); opacity: 1; }
      24%, 72% { transform: translate(30px, -620px); opacity: 0; }
      73% { transform: translate(-24px, -620px) rotate(4deg); opacity: 1; animation-timing-function: cubic-bezier(0.15, 0.7, 0.3, 1); }
      92% { transform: translate(0, 7px) rotate(-1deg); }
      96% { transform: translate(0, -3px) rotate(0.5deg); animation-timing-function: ease-in-out; }
      100% { transform: translate(0, 0) rotate(0); opacity: 1; }
    }
    @keyframes flame-launch {
      0% { transform: scaleY(1); }
      9% { transform: scaleY(1.7); }
      12%, 23% { transform: scaleY(2.8); }
      24%, 72% { transform: scaleY(2); }
      73% { transform: scaleY(1.6); }
      92% { transform: scaleY(1.25); }
      100% { transform: scaleY(1); }
    }
    .trail { pointer-events: none; }
    /* fire trail: each tongue flares hot, burns orange, cools to grey smoke and fades */
    .ember { opacity: 0; transform-box: fill-box; transform-origin: center top; }
    .ember-outer { fill: #ff6a3d; stroke: var(--ink); stroke-width: 1.2; stroke-linejoin: round; }
    .ember-core { fill: #ffe2a8; }
    :host(.launch) .ember { animation: ember 3.4s ease-out var(--d, 1s) both; }
    :host(.launch) .ember-outer { animation: ember-cool 3.4s ease-out var(--d, 1s) both; }
    :host(.launch) .ember-core { animation: ember-core 3.4s ease-out var(--d, 1s) both; }
    @keyframes ember {
      0% { opacity: 0; transform: scale(0.2) rotate(0); }
      8% { opacity: 1; transform: scale(1.15) rotate(-6deg); }
      16% { transform: scale(0.95) rotate(5deg); }
      24% { transform: scale(1.1) rotate(-4deg); }
      34% { transform: scale(1) rotate(3deg); }
      55% { opacity: 0.8; transform: scale(1.4) rotate(-2deg); }
      80% { opacity: 0.32; transform: scale(2.1) rotate(2deg); }
      100% { opacity: 0; transform: scale(2.5) rotate(0); }
    }
    @keyframes ember-cool {
      0%, 25% { fill: #ff6a3d; stroke-opacity: 1; }
      42% { fill: #ff9b54; stroke-opacity: 0.6; }
      62%, 100% { fill: var(--ink-soft); stroke-opacity: 0; }
    }
    @keyframes ember-core { 0%, 35% { opacity: 1; } 55%, 100% { opacity: 0; } }

    /* straight exhaust streak: draws up with Bit (same easing as the climb), then cools and dissipates */
    .streak-smoke, .streak-fire { fill: none; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
    .streak-smoke { stroke: var(--ink-soft); stroke-width: 9; }
    .streak-fire { stroke: #ff6a3d; stroke-width: 3; }
    :host(.launch) .streak-smoke { animation: streak-smoke 9s linear both; }
    :host(.launch) .streak-fire { animation: streak-fire 9s linear both; }
    @keyframes streak-smoke {
      0% { opacity: 0; stroke-dashoffset: 1; }
      10% { opacity: 0.22; stroke-dashoffset: 1; stroke-width: 9; animation-timing-function: cubic-bezier(0.55, 0, 0.9, 0.45); }
      23% { opacity: 0.22; stroke-dashoffset: 0; }
      45% { opacity: 0.14; stroke-width: 14; }
      68%, 100% { opacity: 0; stroke-dashoffset: 0; stroke-width: 18; }
    }
    @keyframes streak-fire {
      0% { opacity: 0; stroke-dashoffset: 1; stroke: #ff6a3d; }
      10% { opacity: 0.95; stroke-dashoffset: 1; animation-timing-function: cubic-bezier(0.55, 0, 0.9, 0.45); }
      23% { opacity: 0.95; stroke-dashoffset: 0; stroke: #ff6a3d; }
      30% { opacity: 0.7; stroke: #ff9b54; }
      40% { opacity: 0.3; stroke: var(--ink-soft); }
      55%, 100% { opacity: 0; stroke-dashoffset: 0; stroke: var(--ink-soft); }
    }

    /* engine plume: shown during ignition/lift-off, smaller on the way back down */
    .plume { opacity: 0; transform-box: fill-box; transform-origin: center top; }
    .plume-outer { fill: #ff6a3d; stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; }
    .plume-mid { fill: #ff9b54; }
    .plume-core { fill: #ffe2a8; }
    .plume path { transform-box: fill-box; transform-origin: center top; }
    :host(.launch) .plume { animation: plume 9s linear both; }
    :host(.launch) .plume-outer { animation: flicker 0.11s ease-in-out infinite alternate; }
    :host(.launch) .plume-mid { animation: flicker 0.09s ease-in-out infinite alternate-reverse; }
    :host(.launch) .plume-core { animation: flicker 0.07s ease-in-out infinite alternate; }
    @keyframes plume {
      0%, 3% { opacity: 0; transform: scale(0.3, 0.2); }
      6% { opacity: 1; transform: scale(0.7, 0.5); }
      10% { transform: scale(0.85, 0.75); }
      13%, 23% { opacity: 1; transform: scale(1, 1.25); }
      24%, 72% { opacity: 0; transform: scale(1, 1); }
      73% { opacity: 1; transform: scale(0.75, 0.55); }
      90% { opacity: 1; transform: scale(0.55, 0.35); }
      94%, 100% { opacity: 0; transform: scale(0.3, 0.2); }
    }
    @keyframes flicker {
      from { transform: scale(0.94, 0.88) skewX(-3deg); }
      to { transform: scale(1.05, 1.08) skewX(3deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .float, .beacon, .eyes, .flame, .wave, .star, .question { animation: none !important; }
      .wave { opacity: 1; }
      :host(:hover) .craft { transform: none; }
      :host(.launch) .float, :host(.launch) .flame, :host(.launch) .streak-smoke, :host(.launch) .streak-fire, .flame path, :host(.launch) .ember, :host(.launch) .ember-outer, :host(.launch) .ember-core, :host(.launch) .plume, :host(.launch) .plume path, :host(.wiggle) .craft, :host(.glint) .sheen, :host([data-mood='wave']) .antenna { animation: none; }
      .look { transition: none; }
    }
  `,
})
export class Mascot implements OnDestroy {
  /** Face for the page: happy (Home), wave (About), confused (404). */
  @Input() mood: BitMood = 'happy';
  /** Clickable / focusable (Home). Off elsewhere so Bit is just a picture. */
  @Input() interactive = false;


  /** A click / Enter / Space on Bit. */
  readonly poked = output<void>();
  /** The five-click launch has lifted off. */
  readonly launched = output<void>();
  /** Bit is back in place after the launch. */
  readonly landed = output<void>();

  readonly blip = signal(false);
  readonly sleepy = signal(false);
  readonly glint = signal(false);
  readonly wiggle = signal(false);
  readonly launching = signal(false);

  private readonly theme = inject(Theme);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly look = viewChild<ElementRef<SVGGElement>>('look');

  private ready = false;
  private clicks: number[] = [];
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();

  constructor() {
    // React to theme / accent changes made by the visitor (ignore the initial apply on load).
    let lastMode = this.theme.mode();
    let lastAccent = this.theme.accent();
    effect(() => {
      const mode = this.theme.mode();
      const accent = this.theme.accent();
      if (this.ready && !prefersReducedMotion()) {
        if (mode !== lastMode) {
          if (mode === 'dark') this.pulse('sleepy', this.sleepy, 1600);
          else this.pulse('glint', this.glint, 950);
        }
        if (accent !== lastAccent) this.pulse('wiggle', this.wiggle, 650);
      }
      lastMode = mode;
      lastAccent = accent;
    });

    afterNextRender(() => {
      setTimeout(() => (this.ready = true), 1200);
      if (!prefersReducedMotion()) this.followCursor();
    });

  }

  poke(): void {
    if (!this.interactive || this.launching()) return;
    this.poked.emit();
    if (prefersReducedMotion()) return;

    this.pulse('blip', this.blip, 450);
    const now = Date.now();
    this.clicks = [...this.clicks.filter((t) => now - t < LAUNCH_WINDOW_MS), now];
    if (this.clicks.length >= LAUNCH_CLICKS && !this.launching()) {
      this.clicks = [];
      this.pulse('launch', this.launching, LAUNCH_MS);
      this.timers.set('launched', setTimeout(() => this.launched.emit(), 1000));
      this.timers.set('landed', setTimeout(() => this.landed.emit(), LAUNCH_MS - 400));
    }
  }

  /** Turn a flag on for `ms`, restarting it if it is already on. */
  private pulse(key: string, flag: WritableSignal<boolean>, ms: number): void {
    clearTimeout(this.timers.get(key));
    flag.set(false);
    requestAnimationFrame(() => {
      flag.set(true);
      this.timers.set(key, setTimeout(() => flag.set(false), ms));
    });
  }

  /** Nudge the face toward the pointer; runs outside Angular so it never triggers change detection. */
  private followCursor(): void {
    const el = this.host.nativeElement;
    let frame = 0;
    let px = 0;
    let py = 0;
    const update = () => {
      frame = 0;
      const g = this.look()?.nativeElement;
      if (!g) return;
      const box = el.getBoundingClientRect();
      if (!box.width) return;
      const dx = px - (box.left + box.width / 2);
      const dy = py - (box.top + box.height * 0.45);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / 220);
      g.style.transform = `translate(${((dx / dist) * LOOK_MAX_X * reach).toFixed(2)}px, ${((dy / dist) * LOOK_MAX_Y * reach).toFixed(2)}px)`;
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    this.zone.runOutsideAngular(() => window.addEventListener('pointermove', onMove, { passive: true }));
    this.cleanup = () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }

  private cleanup: () => void = () => undefined;

  ngOnDestroy(): void {
    this.cleanup();
    this.timers.forEach((t) => clearTimeout(t));
  }
}
