/**
 * Things Bit (the satellite mascot on Home) says when clicked. One is picked at random per click,
 * never the same twice in a row. Keep them short - they live in a small speech bubble.
 * The very first line (before any click) is the default intro in home.html, which links to the
 * ground-station blog.
 */
export const BIT_LINES: string[] = [
  'Ping! KS14NM is listening on 433 MHz.',
  'Ask me about CQRS. Actually, ask Krunal.',
  "Fun fact: I'm 100% SVG. No pixels were harmed.",
  "There's no place like 127.0.0.1.",
  "I orbit Earth every 90 minutes. Krunal's builds are faster.",
  'Have you tried turning it off and on again? Works on satellites too.',
  'Houston, we have a merge conflict.',
  'My uptime is better than most microservices.',
  'I run on solar power and good vibes.',
  'Latency from orbit: milliseconds. Latency from a meeting: 30 minutes.',
  'Angular 7 to 19? Bigger jump than my last orbit raise.',
  "I'm not lost. I'm in a highly elliptical orbit.",
  "Debugging tip: explain it to me. I'm a rubber duck, just higher up.",
  'Every satellite needs a ground station. Every dev needs coffee.',
  "Zero bugs today. That's what my logs say, anyway.",
  "Try the colour picker. I'll match your style.",
  'Click me five times fast. I dare you.',
  'LoRa can hear me from hundreds of kilometres away. Neat, right?',
  'Signal strength: excellent. Social life: buffering.',
  "Writing from low Earth orbit. The Wi-Fi's spotty.",
  'I see about 16 sunrises a day. Still not a morning satellite.',
  'git push --to-orbit',
  'Hello, world! (Literally. I can see all of it.)',
  "Krunal mentored 7-10 devs. I mentored zero. I'm a satellite.",
  "If you're reading this, the packet got through.",
  "Beep. Boop. Beep. That's 'hello' in satellite.",
  "Toggle dark mode. I'll take a nap.",
];

/** Said as Bit lifts off in the five-click launch easter egg. */
export const BIT_LAUNCH_LINE = 'Wheeeee! Off to orbit. Back in a bit...';

/** Said once Bit has landed back after the launch. */
export const BIT_RETURN_LINE = 'Okay, okay. Back in orbit.';
