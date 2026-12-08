import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelEntry = {
  /**
   * The model ID or glob pattern that identifies the model (for example, anthropic.claude-opus-* or
   * openai.gpt-oss-*).
   */
  model: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelEntrySchema: Schema<ModelEntry> = s.object<ModelEntry>(
  {
    model: s.string(),
  },
  { additionalProperties: s.json() },
);
