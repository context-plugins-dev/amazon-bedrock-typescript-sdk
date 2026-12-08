import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CitationsConfig = {
  /**
   * Specifies whether citations from the selected document should be used in the model's response.
   * When set to true, the model can generate citations that reference the source documents used to
   * inform the response.
   */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationsConfigSchema: Schema<CitationsConfig> = s.object<CitationsConfig>(
  {
    enabled: s.boolean(),
  },
  { additionalProperties: s.json() },
);
