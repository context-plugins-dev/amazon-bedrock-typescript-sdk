import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tierNameVariantQbtufmSchema, type TierNameVariantQbtufm } from "./tier-name-variant-qbtufm.js";

export type GuardrailContextualGroundingTierConfig = {
  /**
   * The tier that your guardrail uses for contextual grounding. Valid values include: CLASSIC tier
   * – Provides established contextual grounding functionality supporting English, French, and
   * Spanish languages. STANDARD tier – Provides a more robust solution than the CLASSIC tier, with
   * support for reasoning, conversational content and more comprehensive language support. This
   * tier requires that your guardrail use cross-Region inference.
   */
  tierName: TierNameVariantQbtufm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContextualGroundingTierConfigSchema: Schema<GuardrailContextualGroundingTierConfig> =
  s.object<GuardrailContextualGroundingTierConfig>(
    {
      tierName: tierNameVariantQbtufmSchema,
    },
    { additionalProperties: s.json() },
  );
