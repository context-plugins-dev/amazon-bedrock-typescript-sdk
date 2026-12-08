import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailContextualGroundingFilterSchema,
  type ActionGuardrailContextualGroundingFilter,
} from "./action-guardrail-contextual-grounding-filter.js";
import {
  typeGuardrailContextualGroundingFilterSchema,
  type TypeGuardrailContextualGroundingFilter,
} from "./type-guardrail-contextual-grounding-filter.js";

export type GuardrailContextualGroundingFilter = {
  /** The filter type details for the guardrails contextual grounding filter. */
  type: TypeGuardrailContextualGroundingFilter;
  /** The threshold details for the guardrails contextual grounding filter. */
  threshold: number;
  /**
   * The action to take when content fails the contextual grounding evaluation. Supported values
   * include: BLOCK – Block the content and replace it with blocked messaging. NONE – Take no action
   * but return detection information in the trace response.
   */
  action?: ActionGuardrailContextualGroundingFilter;
  /**
   * Indicates whether contextual grounding is enabled for evaluation. When disabled, you aren't
   * charged for the evaluation. The evaluation doesn't appear in the response.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContextualGroundingFilterSchema: Schema<GuardrailContextualGroundingFilter> =
  s.object<GuardrailContextualGroundingFilter>(
    {
      type: typeGuardrailContextualGroundingFilterSchema,
      threshold: s.float64(),
      action: s.optional(s.lazy(() => actionGuardrailContextualGroundingFilterSchema)),
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
