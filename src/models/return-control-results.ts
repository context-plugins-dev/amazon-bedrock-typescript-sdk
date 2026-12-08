import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationResultMemberSchema, type InvocationResultMember } from "./invocation-result-member.js";

export type ReturnControlResults = {
  /** The action's invocation ID. */
  invocationId?: string;
  /** The action invocation result. */
  returnControlInvocationResults?: InvocationResultMember[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const returnControlResultsSchema: Schema<ReturnControlResults> = s.object<ReturnControlResults>(
  {
    invocationId: s.optional(s.string()),
    returnControlInvocationResults: s.optional(s.array(s.lazy(() => invocationResultMemberSchema))),
  },
  { additionalProperties: s.json() },
);
