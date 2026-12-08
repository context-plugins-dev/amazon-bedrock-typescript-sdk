import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeGuardrailCustomWordSchema,
  type BedrockAgentRuntimeGuardrailCustomWord,
} from "./bedrock-agent-runtime-guardrail-custom-word.js";
import {
  bedrockAgentRuntimeGuardrailManagedWordSchema,
  type BedrockAgentRuntimeGuardrailManagedWord,
} from "./bedrock-agent-runtime-guardrail-managed-word.js";

export type BedrockAgentRuntimeGuardrailWordPolicyAssessment = {
  /** The custom word details for words defined in the Guardrail filter. */
  customWords?: BedrockAgentRuntimeGuardrailCustomWord[];
  /** The managed word lists for words defined in the Guardrail filter. */
  managedWordLists?: BedrockAgentRuntimeGuardrailManagedWord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeGuardrailWordPolicyAssessmentSchema: Schema<BedrockAgentRuntimeGuardrailWordPolicyAssessment> =
  s.object<BedrockAgentRuntimeGuardrailWordPolicyAssessment>(
    {
      customWords: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailCustomWordSchema))),
      managedWordLists: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailManagedWordSchema))),
    },
    { additionalProperties: s.json() },
  );
