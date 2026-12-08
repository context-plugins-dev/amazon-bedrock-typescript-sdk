import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationBundleReferenceSchema,
  type ConfigurationBundleReference,
} from "./configuration-bundle-reference.js";

export type TrafficSplitEntry = {
  /** The name of this traffic split variant. */
  name: string;
  /**
   * The percentage of traffic to route to this variant. Weights across all entries must sum to 100.
   */
  weight: number;
  configurationBundle: ConfigurationBundleReference;
  /** The description of this traffic split variant. */
  description?: string;
  /** Key-value metadata associated with this traffic split variant. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficSplitEntrySchema: Schema<TrafficSplitEntry> = s.object<TrafficSplitEntry>(
  {
    name: s.string(),
    weight: s.int(),
    configurationBundle: configurationBundleReferenceSchema,
    description: s.optional(s.string()),
    metadata: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
