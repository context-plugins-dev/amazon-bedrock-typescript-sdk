import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyAnnotatedLine = {
  /** The line number of this text within the source document. */
  lineNumber?: number;
  /** The actual text content of this line from the source document. */
  lineText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAnnotatedLineSchema: Schema<AutomatedReasoningPolicyAnnotatedLine> =
  s.object<AutomatedReasoningPolicyAnnotatedLine>(
    {
      lineNumber: s.optional(s.int()),
      lineText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
