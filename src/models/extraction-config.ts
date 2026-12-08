import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExtractionConfig = {
  /**
   * A map of namespaceKeys to their values. The service substitutes these values into
   * namespaceTemplates during long-term memory extraction to control namespace hierarchy.
   */
  namespaceVariables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionConfigSchema: Schema<ExtractionConfig> = s.object<ExtractionConfig>(
  {
    namespaceVariables: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
