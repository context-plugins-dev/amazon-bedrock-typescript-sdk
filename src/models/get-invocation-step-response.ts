import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationStepSchema, type InvocationStep } from "./invocation-step.js";

export type GetInvocationStepResponse = {
  invocationStep: InvocationStep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvocationStepResponseSchema: Schema<GetInvocationStepResponse> =
  s.object<GetInvocationStepResponse>(
    {
      invocationStep: invocationStepSchema,
    },
    { additionalProperties: s.json() },
  );
