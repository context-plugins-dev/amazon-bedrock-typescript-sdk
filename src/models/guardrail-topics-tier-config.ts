import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tierNameSchema, type TierName } from "./tier-name.js";

export type GuardrailTopicsTierConfig = {
  /**
   * The tier that your guardrail uses for denied topic filters. Valid values include: CLASSIC tier
   * – Provides established guardrails functionality supporting English, French, and Spanish
   * languages. STANDARD tier – Provides a more robust solution than the CLASSIC tier and has more
   * comprehensive language support. This tier requires that your guardrail use cross-Region
   * inference.
   */
  tierName: TierName;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTopicsTierConfigSchema: Schema<GuardrailTopicsTierConfig> =
  s.object<GuardrailTopicsTierConfig>(
    {
      tierName: tierNameSchema,
    },
    { additionalProperties: s.json() },
  );
