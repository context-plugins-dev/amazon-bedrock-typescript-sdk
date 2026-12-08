import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerPrefixSchema, type ProviderPrefix } from "./provider-prefix.js";

export type ModelMapping = {
  providerPrefix?: ProviderPrefix;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelMappingSchema: Schema<ModelMapping> = s.object<ModelMapping>(
  {
    providerPrefix: s.optional(s.lazy(() => providerPrefixSchema)),
  },
  { additionalProperties: s.json() },
);
