import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tierNameVariantOjbwcoSchema, type TierNameVariantOjbwco } from "./tier-name-variant-ojbwco.js";

export type GuardrailContentFiltersTierConfig = {
  /**
   * The tier that your guardrail uses for content filters. Valid values include: CLASSIC tier –
   * Provides established guardrails functionality supporting English, French, and Spanish
   * languages. STANDARD tier – Provides a more robust solution than the CLASSIC tier and has more
   * comprehensive language support. This tier requires that your guardrail use cross-Region
   * inference.
   */
  tierName: TierNameVariantOjbwco;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContentFiltersTierConfigSchema: Schema<GuardrailContentFiltersTierConfig> =
  s.object<GuardrailContentFiltersTierConfig>(
    {
      tierName: tierNameVariantOjbwcoSchema,
    },
    { additionalProperties: s.json() },
  );
