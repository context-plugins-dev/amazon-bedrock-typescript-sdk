import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inlineGroundTruthSchema, type InlineGroundTruth } from "./inline-ground-truth.js";

/** Exactly one member is set. */
export type GroundTruthSource = {
  inline?: InlineGroundTruth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groundTruthSourceSchema: Schema<GroundTruthSource> = s.object<GroundTruthSource>(
  {
    inline: s.optional(s.lazy(() => inlineGroundTruthSchema)),
  },
  { additionalProperties: s.json() },
);
