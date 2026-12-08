import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFoundationModelAgreementRequest = {
  /** Model Id of the model access to delete. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFoundationModelAgreementRequestSchema: Schema<DeleteFoundationModelAgreementRequest> =
  s.object<DeleteFoundationModelAgreementRequest>(
    {
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
