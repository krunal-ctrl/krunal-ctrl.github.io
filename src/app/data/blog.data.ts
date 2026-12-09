/** The blog's series/collections, shown on the /blog hub. Add a new series here. */
export interface BlogCollection {
  id: 'dsa' | 'ground' | 'journal';
  title: string;
  tagline: string;
  route: string;
  /** Short handwritten margin note shown on the series card (blog hub). */
  note: string;
}

export const BLOG_COLLECTIONS: BlogCollection[] = [
  {
    id: 'dsa',
    title: 'DSA Notes',
    tagline: 'LeetCode, broken down — the idea, the code, the complexity, and a hand-drawn sketch.',
    route: '/blog/dsa',
    note: 'O(n) time, O(1) panic',
  },
  {
    id: 'ground',
    title: 'Ground Station',
    tagline: 'Building KS14NM — a DIY TinyGS satellite ground station listening to space.',
    route: '/blog/ground',
    note: '~ 433 MHz ~',
  },
  {
    id: 'journal',
    title: 'Journal',
    tagline: 'Daily notes and one-offs — whatever I happen to be thinking through.',
    route: '/blog/journal',
    note: 'dear diary...',
  },
];
