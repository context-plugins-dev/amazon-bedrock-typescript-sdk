import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ToolDescriptionConfig = {
  /** The tool description as inline text. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDescriptionConfigSchema: Schema<ToolDescriptionConfig> = s.object<ToolDescriptionConfig>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
