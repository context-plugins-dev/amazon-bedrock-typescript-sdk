import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionMetadataShapeSchema, type SessionMetadataShape } from "./session-metadata-shape.js";

/** Exactly one member is set. */
export type EvaluationMetadata = {
  /**
   * A list of session metadata entries containing ground truth data and test scenario identifiers
   * for specific sessions.
   */
  sessionMetadata?: SessionMetadataShape[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationMetadataSchema: Schema<EvaluationMetadata> = s.object<EvaluationMetadata>(
  {
    sessionMetadata: s.optional(s.array(s.lazy(() => sessionMetadataShapeSchema))),
  },
  { additionalProperties: s.json() },
);
