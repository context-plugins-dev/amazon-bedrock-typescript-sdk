import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelInvocationInputSchema, type ModelInvocationInput } from "./model-invocation-input.js";
import {
  preProcessingModelInvocationOutputSchema,
  type PreProcessingModelInvocationOutput,
} from "./pre-processing-model-invocation-output.js";

/** Exactly one member is set. */
export type PreProcessingTrace = {
  modelInvocationInput?: ModelInvocationInput;
  modelInvocationOutput?: PreProcessingModelInvocationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preProcessingTraceSchema: Schema<PreProcessingTrace> = s.object<PreProcessingTrace>(
  {
    modelInvocationInput: s.optional(s.lazy(() => modelInvocationInputSchema)),
    modelInvocationOutput: s.optional(s.lazy(() => preProcessingModelInvocationOutputSchema)),
  },
  { additionalProperties: s.json() },
);
