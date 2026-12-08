import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationInputSchema, type InvocationInput } from "./invocation-input.js";
import { modelInvocationInputSchema, type ModelInvocationInput } from "./model-invocation-input.js";
import { observationSchema, type Observation } from "./observation.js";
import {
  routingClassifierModelInvocationOutputSchema,
  type RoutingClassifierModelInvocationOutput,
} from "./routing-classifier-model-invocation-output.js";

/** Exactly one member is set. */
export type RoutingClassifierTrace = {
  invocationInput?: InvocationInput;
  observation?: Observation;
  modelInvocationInput?: ModelInvocationInput;
  modelInvocationOutput?: RoutingClassifierModelInvocationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingClassifierTraceSchema: Schema<RoutingClassifierTrace> = s.object<RoutingClassifierTrace>(
  {
    invocationInput: s.optional(s.lazy(() => invocationInputSchema)),
    observation: s.optional(s.lazy(() => observationSchema)),
    modelInvocationInput: s.optional(s.lazy(() => modelInvocationInputSchema)),
    modelInvocationOutput: s.optional(s.lazy(() => routingClassifierModelInvocationOutputSchema)),
  },
  { additionalProperties: s.json() },
);
