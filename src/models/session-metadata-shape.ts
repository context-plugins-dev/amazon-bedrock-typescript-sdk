import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groundTruthSourceSchema, type GroundTruthSource } from "./ground-truth-source.js";

export type SessionMetadataShape = {
  /** The unique identifier of the session this metadata applies to. */
  sessionId: string;
  /** An optional test scenario identifier for categorizing and tracking evaluation results. */
  testScenarioId?: string;
  /** Exactly one member is set. */
  groundTruth?: GroundTruthSource;
  /** Additional key-value metadata associated with this session. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionMetadataShapeSchema: Schema<SessionMetadataShape> = s.object<SessionMetadataShape>(
  {
    sessionId: s.string(),
    testScenarioId: s.optional(s.string()),
    groundTruth: s.optional(s.lazy(() => groundTruthSourceSchema)),
    metadata: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
