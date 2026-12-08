import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyStatementLocation = {
  /** The line numbers in the source document where this statement appears. */
  lines: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyStatementLocationSchema: Schema<AutomatedReasoningPolicyStatementLocation> =
  s.object<AutomatedReasoningPolicyStatementLocation>(
    {
      lines: s.array(s.int()),
    },
    { additionalProperties: s.json() },
  );
