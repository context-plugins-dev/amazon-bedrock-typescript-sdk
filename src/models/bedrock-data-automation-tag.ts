import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockDataAutomationTag = {
  key: string;
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationTagSchema: Schema<BedrockDataAutomationTag> =
  s.object<BedrockDataAutomationTag>(
    {
      key: s.string(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
