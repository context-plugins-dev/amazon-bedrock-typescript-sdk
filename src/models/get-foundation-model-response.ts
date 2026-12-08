import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { foundationModelDetailsSchema, type FoundationModelDetails } from "./foundation-model-details.js";

export type GetFoundationModelResponse = {
  modelDetails?: FoundationModelDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFoundationModelResponseSchema: Schema<GetFoundationModelResponse> =
  s.object<GetFoundationModelResponse>(
    {
      modelDetails: s.optional(s.lazy(() => foundationModelDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
