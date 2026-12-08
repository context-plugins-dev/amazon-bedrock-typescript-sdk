import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelInvocationInputSchema, type ModelInvocationInput } from "./model-invocation-input.js";
import {
  postProcessingModelInvocationOutputSchema,
  type PostProcessingModelInvocationOutput,
} from "./post-processing-model-invocation-output.js";

/** Exactly one member is set. */
export type PostProcessingTrace = {
  modelInvocationInput?: ModelInvocationInput;
  modelInvocationOutput?: PostProcessingModelInvocationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postProcessingTraceSchema: Schema<PostProcessingTrace> = s.object<PostProcessingTrace>(
  {
    modelInvocationInput: s.optional(s.lazy(() => modelInvocationInputSchema)),
    modelInvocationOutput: s.optional(s.lazy(() => postProcessingModelInvocationOutputSchema)),
  },
  { additionalProperties: s.json() },
);
