import { SketchName } from '../shared/components/sketch/sketch';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  /** Small hand-drawn doodle shown in the card's corner (see shared/components/sketch). */
  doodle?: SketchName;
}
