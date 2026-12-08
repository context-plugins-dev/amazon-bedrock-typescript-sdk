import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationInputSchema, type InvocationInput } from "./invocation-input.js";
import { modelInvocationInputSchema, type ModelInvocationInput } from "./model-invocation-input.js";
import { observationSchema, type Observation } from "./observation.js";
import {
  orchestrationModelInvocationOutputSchema,
  type OrchestrationModelInvocationOutput,
} from "./orchestration-model-invocation-output.js";
import { rationaleSchema, type Rationale } from "./rationale.js";

/** Exactly one member is set. */
export type OrchestrationTrace = {
  rationale?: Rationale;
  invocationInput?: InvocationInput;
  observation?: Observation;
  modelInvocationInput?: ModelInvocationInput;
  modelInvocationOutput?: OrchestrationModelInvocationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orchestrationTraceSchema: Schema<OrchestrationTrace> = s.object<OrchestrationTrace>(
  {
    rationale: s.optional(s.lazy(() => rationaleSchema)),
    invocationInput: s.optional(s.lazy(() => invocationInputSchema)),
    observation: s.optional(s.lazy(() => observationSchema)),
    modelInvocationInput: s.optional(s.lazy(() => modelInvocationInputSchema)),
    modelInvocationOutput: s.optional(s.lazy(() => orchestrationModelInvocationOutputSchema)),
  },
  { additionalProperties: s.json() },
);
