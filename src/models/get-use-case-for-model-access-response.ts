import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUseCaseForModelAccessResponse = {
  /** Get customer profile Response. */
  formData: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUseCaseForModelAccessResponseSchema: Schema<GetUseCaseForModelAccessResponse> =
  s.object<GetUseCaseForModelAccessResponse>(
    {
      formData: s.string(),
    },
    { additionalProperties: s.json() },
  );
