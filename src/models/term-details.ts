import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { legalTermSchema, type LegalTerm } from "./legal-term.js";
import { pricingTermSchema, type PricingTerm } from "./pricing-term.js";
import { supportTermSchema, type SupportTerm } from "./support-term.js";
import { validityTermSchema, type ValidityTerm } from "./validity-term.js";

export type TermDetails = {
  usageBasedPricingTerm: PricingTerm;
  legalTerm: LegalTerm;
  supportTerm: SupportTerm;
  validityTerm?: ValidityTerm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const termDetailsSchema: Schema<TermDetails> = s.object<TermDetails>(
  {
    usageBasedPricingTerm: pricingTermSchema,
    legalTerm: legalTermSchema,
    supportTerm: supportTermSchema,
    validityTerm: s.optional(s.lazy(() => validityTermSchema)),
  },
  { additionalProperties: s.json() },
);
