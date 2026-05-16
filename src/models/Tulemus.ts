import type { Sportlane } from "./Sportlane";

export type Tulemus = {
  id?: number;
  spordiala: string;
  tulemus: number;
  sportlane?: Sportlane;
};