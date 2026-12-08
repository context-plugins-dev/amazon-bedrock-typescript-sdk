import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailPiiEntityFilterSchema,
  type ActionGuardrailPiiEntityFilter,
} from "./action-guardrail-pii-entity-filter.js";
import {
  typeGuardrailPiiEntityFilterSchema,
  type TypeGuardrailPiiEntityFilter,
} from "./type-guardrail-pii-entity-filter.js";

export type GuardrailPiiEntityFilter = {
  /** The PII entity filter match. */
  match: string;
  /** The PII entity filter type. */
  type: TypeGuardrailPiiEntityFilter;
  /** The PII entity filter action. */
  action: ActionGuardrailPiiEntityFilter;
  /**
   * Indicates whether personally identifiable information (PII) that breaches the guardrail
   * configuration is detected.
   */
  detected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailPiiEntityFilterSchema: Schema<GuardrailPiiEntityFilter> =
  s.object<GuardrailPiiEntityFilter>(
    {
      match: s.string(),
      type: typeGuardrailPiiEntityFilterSchema,
      action: actionGuardrailPiiEntityFilterSchema,
      detected: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
