import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionBedrockAgentRuntimeGuardrailPiiEntityFilterSchema,
  type ActionBedrockAgentRuntimeGuardrailPiiEntityFilter,
} from "./action-bedrock-agent-runtime-guardrail-pii-entity-filter.js";
import {
  typeBedrockAgentRuntimeGuardrailPiiEntityFilterSchema,
  type TypeBedrockAgentRuntimeGuardrailPiiEntityFilter,
} from "./type-bedrock-agent-runtime-guardrail-pii-entity-filter.js";

export type BedrockAgentRuntimeGuardrailPiiEntityFilter = {
  /** The type of PII the Guardrail filter has identified and removed. */
  type?: TypeBedrockAgentRuntimeGuardrailPiiEntityFilter;
  /** The match to settings in the Guardrail filter to identify and remove PII. */
  match?: string;
  /** The action of the Guardrail filter to identify and remove PII. */
  action?: ActionBedrockAgentRuntimeGuardrailPiiEntityFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailPiiEntityFilterSchema: Schema<BedrockAgentRuntimeGuardrailPiiEntityFilter> =
  s.object<BedrockAgentRuntimeGuardrailPiiEntityFilter>(
    {
      type: s.optional(s.lazy(() => typeBedrockAgentRuntimeGuardrailPiiEntityFilterSchema)),
      match: s.optional(s.string()),
      action: s.optional(s.lazy(() => actionBedrockAgentRuntimeGuardrailPiiEntityFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
