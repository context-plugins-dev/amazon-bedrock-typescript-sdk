import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The invocation state for the agent alias. If the agent alias is running, the value is
 * ACCEPT_INVOCATIONS. If the agent alias is paused, the value is REJECT_INVOCATIONS. Use the
 * UpdateAgentAlias operation to change the invocation state.
 */
export const AliasInvocationState = {
  AcceptInvocations: "ACCEPT_INVOCATIONS",
  RejectInvocations: "REJECT_INVOCATIONS",
} as const;
export type AliasInvocationState =
  | (typeof AliasInvocationState)[keyof typeof AliasInvocationState]
  | (string & {});

export const aliasInvocationStateSchema: EnumSchema<AliasInvocationState> =
  s.enumOf<AliasInvocationState>(AliasInvocationState);
