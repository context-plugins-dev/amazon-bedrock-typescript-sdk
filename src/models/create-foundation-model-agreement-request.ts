import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFoundationModelAgreementRequest = {
  /** An offer token encapsulates the information for an offer. */
  offerToken: string;
  /** Model Id of the model for the access request. */
  modelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFoundationModelAgreementRequestSchema: Schema<CreateFoundationModelAgreementRequest> =
  s.object<CreateFoundationModelAgreementRequest>(
    {
      offerToken: s.string(),
      modelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
