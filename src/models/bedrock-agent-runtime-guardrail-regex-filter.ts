import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockAgentRuntimeGuardrailRegexFilterSchema,
  type ActionBedrockAgentRuntimeGuardrailRegexFilter,
} from "./action-bedrock-agent-runtime-guardrail-regex-filter.js";

export type BedrockAgentRuntimeGuardrailRegexFilter = {
  /** The name details for the regex filter used in the Guardrail. */
  name?: string;
  /** The regex details for the regex filter used in the Guardrail. */
  regex?: string;
  /** The match details for the regex filter used in the Guardrail. */
  match?: string;
  /** The action details for the regex filter used in the Guardrail. */
  action?: ActionBedrockAgentRuntimeGuardrailRegexFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailRegexFilterSchema: Schema<BedrockAgentRuntimeGuardrailRegexFilter> =
  s.object<BedrockAgentRuntimeGuardrailRegexFilter>(
    {
      name: s.optional(s.string()),
      regex: s.optional(s.string()),
      match: s.optional(s.string()),
      action: s.optional(s.lazy(() => actionBedrockAgentRuntimeGuardrailRegexFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
