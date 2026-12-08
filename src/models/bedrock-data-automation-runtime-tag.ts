import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockDataAutomationRuntimeTag = {
  key: string;
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationRuntimeTagSchema: Schema<BedrockDataAutomationRuntimeTag> =
  s.object<BedrockDataAutomationRuntimeTag>(
    {
      key: s.string(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
