import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFoundationModelAgreementResponse = {
  /** Model Id of the model for the access request. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFoundationModelAgreementResponseSchema: Schema<CreateFoundationModelAgreementResponse> =
  s.object<CreateFoundationModelAgreementResponse>(
    {
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
