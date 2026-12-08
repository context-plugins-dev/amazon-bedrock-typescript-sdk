import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the agent that the version belongs to. */
export const AgentStatusAmazonBedrockAgentversionsApi = {
  Creating: "CREATING",
  Preparing: "PREPARING",
  Prepared: "PREPARED",
  NotPrepared: "NOT_PREPARED",
  Deleting: "DELETING",
  Failed: "FAILED",
  Versioning: "VERSIONING",
  Updating: "UPDATING",
} as const;
export type AgentStatusAmazonBedrockAgentversionsApi =
  | (typeof AgentStatusAmazonBedrockAgentversionsApi)[keyof typeof AgentStatusAmazonBedrockAgentversionsApi]
  | (string & {});

export const agentStatusAmazonBedrockAgentversionsApiSchema: EnumSchema<AgentStatusAmazonBedrockAgentversionsApi> =
  s.enumOf<AgentStatusAmazonBedrockAgentversionsApi>(AgentStatusAmazonBedrockAgentversionsApi);
