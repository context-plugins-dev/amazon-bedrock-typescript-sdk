import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiInvocationInputSchema, type ApiInvocationInput } from "./api-invocation-input.js";
import { functionInvocationInputSchema, type FunctionInvocationInput } from "./function-invocation-input.js";

/** Exactly one member is set. */
export type InvocationInputMember = {
  apiInvocationInput?: ApiInvocationInput;
  functionInvocationInput?: FunctionInvocationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationInputMemberSchema: Schema<InvocationInputMember> = s.object<InvocationInputMember>(
  {
    apiInvocationInput: s.optional(s.lazy(() => apiInvocationInputSchema)),
    functionInvocationInput: s.optional(s.lazy(() => functionInvocationInputSchema)),
  },
  { additionalProperties: s.json() },
);
