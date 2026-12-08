import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeFindingSchema, type TypeFinding } from "./type-finding.js";

export type Finding = {
  /**
   * The type or category of the finding. This classifies the finding as an error, warning,
   * recommendation, or informational message to help users understand the severity and nature of
   * the issue.
   */
  type?: TypeFinding;
  /**
   * A human-readable description of the finding. This provides detailed information about the
   * issue, recommendation, or validation result to help users understand and address the finding.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSchema: Schema<Finding> = s.object<Finding>(
  {
    type: s.optional(s.lazy(() => typeFindingSchema)),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
