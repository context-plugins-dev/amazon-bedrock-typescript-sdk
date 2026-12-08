import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the agent. */
export const AgentStatusVariantBhalsf = {
  Creating: "CREATING",
  Preparing: "PREPARING",
  Prepared: "PREPARED",
  NotPrepared: "NOT_PREPARED",
  Deleting: "DELETING",
  Failed: "FAILED",
  Versioning: "VERSIONING",
  Updating: "UPDATING",
} as const;
export type AgentStatusVariantBhalsf =
  | (typeof AgentStatusVariantBhalsf)[keyof typeof AgentStatusVariantBhalsf]
  | (string & {});

export const agentStatusVariantBhalsfSchema: EnumSchema<AgentStatusVariantBhalsf> =
  s.enumOf<AgentStatusVariantBhalsf>(AgentStatusVariantBhalsf);
