import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiResultModelSchema, type ApiResultModel } from "./api-result-model.js";
import { functionResultSchema, type FunctionResult } from "./function-result.js";

/** Exactly one member is set. */
export type InvocationResultMember = {
  apiResult?: ApiResultModel;
  functionResult?: FunctionResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationResultMemberSchema: Schema<InvocationResultMember> = s.object<InvocationResultMember>(
  {
    apiResult: s.optional(s.lazy(() => apiResultModelSchema)),
    functionResult: s.optional(s.lazy(() => functionResultSchema)),
  },
  { additionalProperties: s.json() },
);
