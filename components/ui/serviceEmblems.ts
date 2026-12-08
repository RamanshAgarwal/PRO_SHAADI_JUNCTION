import type { ServiceSlug } from "@/lib/site";
import { MandapIcon, MarigoldIcon, RingsIcon } from "./Icons";

/** Fine-line emblem for each service — keeps service visuals consistent site-wide. */
export const serviceEmblems: Record<ServiceSlug, typeof RingsIcon> = {
  "matrimonial-matchmaking": RingsIcon,
  "wedding-planning": MandapIcon,
  "vendor-discovery": MarigoldIcon,
};
