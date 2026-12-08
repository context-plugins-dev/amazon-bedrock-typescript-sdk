import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailContextualGroundingFilterConfigSchema,
  type ActionGuardrailContextualGroundingFilterConfig,
} from "./action-guardrail-contextual-grounding-filter-config.js";
import {
  typeGuardrailContextualGroundingFilterConfigSchema,
  type TypeGuardrailContextualGroundingFilterConfig,
} from "./type-guardrail-contextual-grounding-filter-config.js";

export type GuardrailContextualGroundingFilterConfig = {
  /** The filter details for the guardrails contextual grounding filter. */
  type: TypeGuardrailContextualGroundingFilterConfig;
  /** The threshold details for the guardrails contextual grounding filter. */
  threshold: number;
  /**
   * Specifies the action to take when content fails the contextual grounding evaluation. Supported
   * values include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no
   * action but return detection information in the trace response.
   */
  action?: ActionGuardrailContextualGroundingFilterConfig;
  /**
   * Specifies whether to enable contextual grounding evaluation. When disabled, you aren't charged
   * for the evaluation. The evaluation doesn't appear in the response.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContextualGroundingFilterConfigSchema: Schema<GuardrailContextualGroundingFilterConfig> =
  s.object<GuardrailContextualGroundingFilterConfig>(
    {
      type: typeGuardrailContextualGroundingFilterConfigSchema,
      threshold: s.float64(),
      action: s.optional(s.lazy(() => actionGuardrailContextualGroundingFilterConfigSchema)),
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
