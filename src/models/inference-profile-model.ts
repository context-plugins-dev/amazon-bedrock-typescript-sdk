import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InferenceProfileModel = {
  /** The Amazon Resource Name (ARN) of the model. */
  modelArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceProfileModelSchema: Schema<InferenceProfileModel> = s.object<InferenceProfileModel>(
  {
    modelArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
