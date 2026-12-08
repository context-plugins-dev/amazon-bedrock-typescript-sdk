import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type GroundTruthTurnInput = {
  /** The text prompt for this conversation turn. */
  prompt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groundTruthTurnInputSchema: Schema<GroundTruthTurnInput> = s.object<GroundTruthTurnInput>(
  {
    prompt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
