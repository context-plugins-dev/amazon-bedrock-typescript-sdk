import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UseCaseForModelAccessRequest = {
  /** Put customer profile Request. */
  formData: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const useCaseForModelAccessRequestSchema: Schema<UseCaseForModelAccessRequest> =
  s.object<UseCaseForModelAccessRequest>(
    {
      formData: s.string(),
    },
    { additionalProperties: s.json() },
  );
