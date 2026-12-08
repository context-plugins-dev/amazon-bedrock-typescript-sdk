import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionGuardrailTraceSchema, type ActionGuardrailTrace } from "./action-guardrail-trace.js";
import {
  bedrockAgentRuntimeGuardrailAssessmentSchema,
  type BedrockAgentRuntimeGuardrailAssessment,
} from "./bedrock-agent-runtime-guardrail-assessment.js";
import { metadataSchema, type Metadata } from "./metadata.js";

export type GuardrailTrace = {
  /** The trace action details used with the Guardrail. */
  action?: ActionGuardrailTrace;
  /** The details of the trace Id used in the Guardrail Trace. */
  traceId?: string;
  /** The details of the input assessments used in the Guardrail Trace. */
  inputAssessments?: BedrockAgentRuntimeGuardrailAssessment[];
  /** The details of the output assessments used in the Guardrail Trace. */
  outputAssessments?: BedrockAgentRuntimeGuardrailAssessment[];
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTraceSchema: Schema<GuardrailTrace> = s.object<GuardrailTrace>(
  {
    action: s.optional(s.lazy(() => actionGuardrailTraceSchema)),
    traceId: s.optional(s.string()),
    inputAssessments: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailAssessmentSchema))),
    outputAssessments: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeGuardrailAssessmentSchema))),
    metadata: s.optional(s.lazy(() => metadataSchema)),
  },
  { additionalProperties: s.json() },
);
