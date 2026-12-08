import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowserSigningConfigInput = {
  /**
   * Specifies whether browser signing is enabled. When enabled, the browser will cryptographically
   * sign HTTP requests to identify itself as an AI agent to bot control vendors.
   */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserSigningConfigInputSchema: Schema<BrowserSigningConfigInput> =
  s.object<BrowserSigningConfigInput>(
    {
      enabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
