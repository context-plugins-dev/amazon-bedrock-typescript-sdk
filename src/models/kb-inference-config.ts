import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { textInferenceConfigSchema, type TextInferenceConfig } from "./text-inference-config.js";

export type KbInferenceConfig = {
  textInferenceConfig?: TextInferenceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kbInferenceConfigSchema: Schema<KbInferenceConfig> = s.object<KbInferenceConfig>(
  {
    textInferenceConfig: s.optional(s.lazy(() => textInferenceConfigSchema)),
  },
  { additionalProperties: s.json() },
);
