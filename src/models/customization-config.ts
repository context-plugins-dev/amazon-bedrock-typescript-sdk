import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distillationConfigSchema, type DistillationConfig } from "./distillation-config.js";
import { rftConfigSchema, type RftConfig } from "./rft-config.js";

/** Exactly one member is set. */
export type CustomizationConfig = {
  distillationConfig?: DistillationConfig;
  rftConfig?: RftConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customizationConfigSchema: Schema<CustomizationConfig> = s.object<CustomizationConfig>(
  {
    distillationConfig: s.optional(s.lazy(() => distillationConfigSchema)),
    rftConfig: s.optional(s.lazy(() => rftConfigSchema)),
  },
  { additionalProperties: s.json() },
);
