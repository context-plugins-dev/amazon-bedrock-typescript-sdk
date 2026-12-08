import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tier that your guardrail uses for content filters. Valid values include: CLASSIC tier –
 * Provides established guardrails functionality supporting English, French, and Spanish languages.
 * STANDARD tier – Provides a more robust solution than the CLASSIC tier and has more comprehensive
 * language support. This tier requires that your guardrail use cross-Region inference.
 */
export const TierNameVariantOjbwco = {
  Classic: "CLASSIC",
  Standard: "STANDARD",
} as const;
export type TierNameVariantOjbwco =
  | (typeof TierNameVariantOjbwco)[keyof typeof TierNameVariantOjbwco]
  | (string & {});

export const tierNameVariantOjbwcoSchema: EnumSchema<TierNameVariantOjbwco> =
  s.enumOf<TierNameVariantOjbwco>(TierNameVariantOjbwco);
