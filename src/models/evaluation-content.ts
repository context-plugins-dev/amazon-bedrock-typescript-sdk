import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EvaluationContent = {
  /**
   * The text content of the ground truth data. Used for expected response text and assertion
   * statements.
   */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationContentSchema: Schema<EvaluationContent> = s.object<EvaluationContent>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
