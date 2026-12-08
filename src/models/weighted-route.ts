import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetTrafficSplitEntrySchema, type TargetTrafficSplitEntry } from "./target-traffic-split-entry.js";

export type WeightedRoute = {
  /** The traffic split entries defining how traffic is distributed between targets. */
  trafficSplit: TargetTrafficSplitEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weightedRouteSchema: Schema<WeightedRoute> = s.object<WeightedRoute>(
  {
    trafficSplit: s.array(s.lazy(() => targetTrafficSplitEntrySchema)),
  },
  { additionalProperties: s.json() },
);
