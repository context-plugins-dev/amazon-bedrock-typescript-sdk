import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficSplitEntrySchema, type TrafficSplitEntry } from "./traffic-split-entry.js";

export type WeightedOverride = {
  /**
   * The traffic split entries defining how traffic is distributed between configuration bundle
   * versions.
   */
  trafficSplit: TrafficSplitEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weightedOverrideSchema: Schema<WeightedOverride> = s.object<WeightedOverride>(
  {
    trafficSplit: s.array(s.lazy(() => trafficSplitEntrySchema)),
  },
  { additionalProperties: s.json() },
);
