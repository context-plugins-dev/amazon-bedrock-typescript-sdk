import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type InferenceProfileModelSource = {
  /**
   * The ARN of the model or system-defined inference profile that is the source for the inference
   * profile.
   */
  copyFrom?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceProfileModelSourceSchema: Schema<InferenceProfileModelSource> =
  s.object<InferenceProfileModelSource>(
    {
      copyFrom: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
