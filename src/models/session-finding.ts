import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type SessionFinding = {
  /**
   * The identifier or name of the location in the session where the failure was found, interpreted
   * according to targetType.
   */
  targetId?: string;
  /** The type of location that targetId refers to. */
  targetType?: TargetType;
  /** A description of the failure. */
  description: string;
  /** The category of the failure. */
  category?: string;
  /** The confidence that the finding is a failure, from 0 to 1. */
  confidence?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionFindingSchema: Schema<SessionFinding> = s.object<SessionFinding>(
  {
    targetId: s.optional(s.string()),
    targetType: s.optional(s.lazy(() => targetTypeSchema)),
    description: s.string(),
    category: s.optional(s.string()),
    confidence: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
