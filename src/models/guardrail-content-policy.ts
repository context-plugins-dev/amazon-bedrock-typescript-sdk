import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailContentFilterSchema, type GuardrailContentFilter } from "./guardrail-content-filter.js";
import {
  guardrailContentFiltersTierSchema,
  type GuardrailContentFiltersTier,
} from "./guardrail-content-filters-tier.js";

export type GuardrailContentPolicy = {
  /**
   * Contains the type of the content filter and how strongly it should apply to prompts and model
   * responses.
   */
  filters?: GuardrailContentFilter[];
  tier?: GuardrailContentFiltersTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailContentPolicySchema: Schema<GuardrailContentPolicy> = s.object<GuardrailContentPolicy>(
  {
    filters: s.optional(s.array(s.lazy(() => guardrailContentFilterSchema))),
    tier: s.optional(s.lazy(() => guardrailContentFiltersTierSchema)),
  },
  { additionalProperties: s.json() },
);
