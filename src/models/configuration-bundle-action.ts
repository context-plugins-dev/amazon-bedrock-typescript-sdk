import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { staticOverrideSchema, type StaticOverride } from "./static-override.js";
import { weightedOverrideSchema, type WeightedOverride } from "./weighted-override.js";

/** Exactly one member is set. */
export type ConfigurationBundleAction = {
  staticOverride?: StaticOverride;
  weightedOverride?: WeightedOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationBundleActionSchema: Schema<ConfigurationBundleAction> =
  s.object<ConfigurationBundleAction>(
    {
      staticOverride: s.optional(s.lazy(() => staticOverrideSchema)),
      weightedOverride: s.optional(s.lazy(() => weightedOverrideSchema)),
    },
    { additionalProperties: s.json() },
  );
