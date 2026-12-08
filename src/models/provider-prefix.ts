import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProviderPrefix = {
  /**
   * Whether clients can omit the provider prefix from model IDs. If true, the gateway accepts model
   * IDs without the prefix and restores the full prefixed form before forwarding to the provider.
   * The default is false.
   */
  strip?: boolean;
  /**
   * The single character that separates the provider prefix from the model name (for example, .).
   * The default is ..
   */
  separator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerPrefixSchema: Schema<ProviderPrefix> = s.object<ProviderPrefix>(
  {
    strip: s.optional(s.boolean()),
    separator: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
