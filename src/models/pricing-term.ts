import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionalPriceRateSchema, type DimensionalPriceRate } from "./dimensional-price-rate.js";

export type PricingTerm = {
  /** Describes a usage price for each dimension. */
  rateCard: DimensionalPriceRate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pricingTermSchema: Schema<PricingTerm> = s.object<PricingTerm>(
  {
    rateCard: s.array(s.lazy(() => dimensionalPriceRateSchema)),
  },
  { additionalProperties: s.json() },
);
