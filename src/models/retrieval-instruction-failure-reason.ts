import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";
import { fieldNameSchema, type FieldName } from "./field-name.js";

export type RetrievalInstructionFailureReason = {
  /**
   * The instruction field this entry is about. Present on review rejections of a specific field;
   * absent when the failure applies to the whole review, because a client-side execution failure or
   * a service fault has no single field.
   */
  fieldName?: FieldName;
  /**
   * Stable, machine-readable classification by fault attribution. Valid values: CONTENT_REJECTED –
   * The review rejected the named field's content; revise the text and resubmit. CLIENT_ERROR – The
   * review could not run for a customer-side reason, for example the customer managed AWS KMS key
   * could not be used; fix the configuration and resubmit. INTERNAL_ERROR – The review could not
   * complete due to a service fault; retry the create or update. New values may be added over time;
   * your client should tolerate values it does not recognize and treat them as a failure.
   */
  code: Code;
  /** Human-readable explanation of the specific cause. Never contains the customer's own text. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalInstructionFailureReasonSchema: Schema<RetrievalInstructionFailureReason> =
  s.object<RetrievalInstructionFailureReason>(
    {
      fieldName: s.optional(s.lazy(() => fieldNameSchema)),
      code: codeSchema,
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
