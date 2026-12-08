import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCustomModelResponse = {
  /** The Amazon Resource Name (ARN) of the new custom model. */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomModelResponseSchema: Schema<CreateCustomModelResponse> =
  s.object<CreateCustomModelResponse>(
    {
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
