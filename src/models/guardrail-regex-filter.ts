import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGuardrailRegexFilterSchema,
  type ActionGuardrailRegexFilter,
} from "./action-guardrail-regex-filter.js";

export type GuardrailRegexFilter = {
  /** The regex filter name. */
  name?: string;
  /** The regesx filter match. */
  match?: string;
  /** The regex query. */
  regex?: string;
  /** The region filter action. */
  action: ActionGuardrailRegexFilter;
  /**
   * Indicates whether custom regex entities that breach the guardrail configuration are detected.
   */
  detected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailRegexFilterSchema: Schema<GuardrailRegexFilter> = s.object<GuardrailRegexFilter>(
  {
    name: s.optional(s.string()),
    match: s.optional(s.string()),
    regex: s.optional(s.string()),
    action: actionGuardrailRegexFilterSchema,
    detected: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
