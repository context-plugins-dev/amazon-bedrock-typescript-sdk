import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowserSigningConfigOutput = {
  /**
   * Indicates whether browser signing is currently enabled for cryptographic agent identification
   * using HTTP message signatures.
   */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserSigningConfigOutputSchema: Schema<BrowserSigningConfigOutput> =
  s.object<BrowserSigningConfigOutput>(
    {
      enabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
