import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customOrchestrationTraceSchema,
  type CustomOrchestrationTrace,
} from "./custom-orchestration-trace.js";
import { failureTraceSchema, type FailureTrace } from "./failure-trace.js";
import { guardrailTraceSchema, type GuardrailTrace } from "./guardrail-trace.js";
import { orchestrationTraceSchema, type OrchestrationTrace } from "./orchestration-trace.js";
import { postProcessingTraceSchema, type PostProcessingTrace } from "./post-processing-trace.js";
import { preProcessingTraceSchema, type PreProcessingTrace } from "./pre-processing-trace.js";
import { routingClassifierTraceSchema, type RoutingClassifierTrace } from "./routing-classifier-trace.js";

/** Exactly one member is set. */
export type Trace = {
  guardrailTrace?: GuardrailTrace;
  /** Exactly one member is set. */
  preProcessingTrace?: PreProcessingTrace;
  /** Exactly one member is set. */
  orchestrationTrace?: OrchestrationTrace;
  /** Exactly one member is set. */
  postProcessingTrace?: PostProcessingTrace;
  /** Exactly one member is set. */
  routingClassifierTrace?: RoutingClassifierTrace;
  failureTrace?: FailureTrace;
  customOrchestrationTrace?: CustomOrchestrationTrace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traceSchema: Schema<Trace> = s.object<Trace>(
  {
    guardrailTrace: s.optional(s.lazy(() => guardrailTraceSchema)),
    preProcessingTrace: s.optional(s.lazy(() => preProcessingTraceSchema)),
    orchestrationTrace: s.optional(s.lazy(() => orchestrationTraceSchema)),
    postProcessingTrace: s.optional(s.lazy(() => postProcessingTraceSchema)),
    routingClassifierTrace: s.optional(s.lazy(() => routingClassifierTraceSchema)),
    failureTrace: s.optional(s.lazy(() => failureTraceSchema)),
    customOrchestrationTrace: s.optional(s.lazy(() => customOrchestrationTraceSchema)),
  },
  { additionalProperties: s.json() },
);
