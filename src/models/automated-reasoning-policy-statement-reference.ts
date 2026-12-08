import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyStatementReference = {
  /** The unique identifier of the document containing the referenced statement. */
  documentId: string;
  /** The unique identifier of the specific atomic statement being referenced. */
  statementId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyStatementReferenceSchema: Schema<AutomatedReasoningPolicyStatementReference> =
  s.object<AutomatedReasoningPolicyStatementReference>(
    {
      documentId: s.string(),
      statementId: s.string(),
    },
    { additionalProperties: s.json() },
  );
