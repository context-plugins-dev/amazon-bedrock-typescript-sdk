import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The invocation state for the agent alias. To pause the agent alias, set the value to
 * REJECT_INVOCATIONS. To start the agent alias running again, set the value to ACCEPT_INVOCATIONS.
 * Use the GetAgentAlias, or ListAgentAliases, operation to get the invocation state of an agent
 * alias.
 */
export const AliasInvocationStateAgentsAgentaliasesRequest = {
  AcceptInvocations: "ACCEPT_INVOCATIONS",
  RejectInvocations: "REJECT_INVOCATIONS",
} as const;
export type AliasInvocationStateAgentsAgentaliasesRequest =
  | (typeof AliasInvocationStateAgentsAgentaliasesRequest)[keyof typeof AliasInvocationStateAgentsAgentaliasesRequest]
  | (string & {});

export const aliasInvocationStateAgentsAgentaliasesRequestSchema: EnumSchema<AliasInvocationStateAgentsAgentaliasesRequest> =
  s.enumOf<AliasInvocationStateAgentsAgentaliasesRequest>(AliasInvocationStateAgentsAgentaliasesRequest);
