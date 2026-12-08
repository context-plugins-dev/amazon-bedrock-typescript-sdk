import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationSchema, type Validation } from "./validation.js";

export type LlmExtractionConfig = {
  /**
   * Instructions for extraction. Supports built-in operators like LATEST_VALUE or custom
   * natural-language instructions.
   */
  llmExtractionInstruction?: string;
  /** Description of what this metadata field represents. */
  definition: string;
  /** Exactly one member is set. */
  validation?: Validation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const llmExtractionConfigSchema: Schema<LlmExtractionConfig> = s.object<LlmExtractionConfig>(
  {
    llmExtractionInstruction: s.optional(s.string()),
    definition: s.string(),
    validation: s.optional(s.lazy(() => validationSchema)),
  },
  { additionalProperties: s.json() },
);
