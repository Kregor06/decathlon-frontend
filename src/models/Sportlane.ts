import type { Tulemus } from "./Tulemus";

export type Sportlane = {
  id?: number;
  eesnimi: string;
  perenimi: string;
  riik: string;
  synniaasta: number;
  tulemused?: Tulemus[];
};