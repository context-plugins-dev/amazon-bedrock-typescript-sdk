import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tier that your guardrail uses for contextual grounding. Valid values include: CLASSIC tier –
 * Provides established contextual grounding functionality supporting English, French, and Spanish
 * languages. STANDARD tier – Provides a more robust solution than the CLASSIC tier, with support
 * for reasoning, conversational content and more comprehensive language support. This tier requires
 * that your guardrail use cross-Region inference.
 */
export const TierNameVariantQbtufm = {
  Classic: "CLASSIC",
  Standard: "STANDARD",
} as const;
export type TierNameVariantQbtufm =
  | (typeof TierNameVariantQbtufm)[keyof typeof TierNameVariantQbtufm]
  | (string & {});

export const tierNameVariantQbtufmSchema: EnumSchema<TierNameVariantQbtufm> =
  s.enumOf<TierNameVariantQbtufm>(TierNameVariantQbtufm);
