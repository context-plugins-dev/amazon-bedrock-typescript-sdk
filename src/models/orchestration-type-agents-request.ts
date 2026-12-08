import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of orchestration strategy for the agent. This is set to DEFAULT orchestration
 * type, by default.
 */
export const OrchestrationTypeAgentsRequest = {
  Default: "DEFAULT",
  CustomOrchestration: "CUSTOM_ORCHESTRATION",
} as const;
export type OrchestrationTypeAgentsRequest =
  | (typeof OrchestrationTypeAgentsRequest)[keyof typeof OrchestrationTypeAgentsRequest]
  | (string & {});

export const orchestrationTypeAgentsRequestSchema: EnumSchema<OrchestrationTypeAgentsRequest> =
  s.enumOf<OrchestrationTypeAgentsRequest>(OrchestrationTypeAgentsRequest);
