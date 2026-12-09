import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Sketch } from '../sketch/sketch';

/**
 * Handwritten "Krunal" signature (Caveat, accent colour) with a scribbled underline that draws in.
 * Sized in em, so it scales with the surrounding text: drop it into a heading, a sentence or the
 * footer. Set `--draw-delay` on it to time the underline; inside a `.reveal` it waits until revealed.
 * The name is real text, so headings and links still read "Krunal" to screen readers.
 */
@Component({
  selector: 'app-signature',
  imports: [Sketch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="sig-name">Krunal</span><app-sketch name="squiggle" class="sig-line" />`,
  styles: `
    :host { position: relative; display: inline-block; line-height: 1; white-space: nowrap; }
    .sig-name {
      display: inline-block;
      font-family: var(--font-hand);
      font-size: 1.18em;
      font-weight: 700;
      letter-spacing: 0.01em;
      color: var(--accent);
      transform: rotate(-4deg);
      transition: transform 0.4s var(--ease-spring);
    }
    .sig-line {
      position: absolute;
      left: -4%;
      bottom: -0.22em;
      width: 108%;
      color: var(--accent);
      opacity: 0.7;
      pointer-events: none;
    }
    :host(:hover) .sig-name { transform: rotate(-1deg) translateY(-1px); }
  `,
})
export class Signature {}
