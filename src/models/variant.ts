import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { variantConfigurationSchema, type VariantConfiguration } from "./variant-configuration.js";

export type Variant = {
  /** The name of the variant. Must be C for control or T1 for treatment. */
  name: string;
  /**
   * The percentage of traffic to route to this variant. Weights across all variants must sum to
   * 100.
   */
  weight: number;
  variantConfiguration: VariantConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantSchema: Schema<Variant> = s.object<Variant>(
  {
    name: s.string(),
    weight: s.int(),
    variantConfiguration: variantConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
