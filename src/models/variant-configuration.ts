import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationBundleRefSchema, type ConfigurationBundleRef } from "./configuration-bundle-ref.js";
import { targetRefSchema, type TargetRef } from "./target-ref.js";

export type VariantConfiguration = {
  configurationBundle?: ConfigurationBundleRef;
  target?: TargetRef;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantConfigurationSchema: Schema<VariantConfiguration> = s.object<VariantConfiguration>(
  {
    configurationBundle: s.optional(s.lazy(() => configurationBundleRefSchema)),
    target: s.optional(s.lazy(() => targetRefSchema)),
  },
  { additionalProperties: s.json() },
);
