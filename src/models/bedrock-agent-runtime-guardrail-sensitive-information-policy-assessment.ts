import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeGuardrailPiiEntityFilterSchema,
  type BedrockAgentRuntimeGuardrailPiiEntityFilter,
} from "./bedrock-agent-runtime-guardrail-pii-entity-filter.js";
import {
  bedrockAgentRuntimeGuardrailRegexFilterSchema,
  type BedrockAgentRuntimeGuardrailRegexFilter,
} from "./bedrock-agent-runtime-guardrail-regex-filter.js";

export type BedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessment = {
  /** The details of the PII entities used in the sensitive policy assessment for the Guardrail. */
  piiEntities?: BedrockAgentRuntimeGuardrailPiiEntityFilter[];
  /** The details of the regexes used in the sensitive policy assessment for the Guardrail. */
  regexes?: BedrockAgentRuntimeGuardrailRegexFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessmentSchema: Schema<BedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessment> =
  s.object<BedrockAgentRuntimeGuardrailSensitiveInformationPolicyAssessment>(
    {
      piiEntities: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailPiiEntityFilterSchema))),
      regexes: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailRegexFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
