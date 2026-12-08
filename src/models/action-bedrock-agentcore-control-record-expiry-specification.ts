import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to apply to the existing record expiry (long-term memory time-to-live) configuration.
 * Set to REMOVE to remove a previously configured time-to-live so that newer records no longer
 * expire. This value is not applicable on create paths.
 */
export const ActionBedrockAgentcoreControlRecordExpirySpecification = {
  Remove: "REMOVE",
} as const;
export type ActionBedrockAgentcoreControlRecordExpirySpecification =
  | (typeof ActionBedrockAgentcoreControlRecordExpirySpecification)[keyof typeof ActionBedrockAgentcoreControlRecordExpirySpecification]
  | (string & {});

export const actionBedrockAgentcoreControlRecordExpirySpecificationSchema: EnumSchema<ActionBedrockAgentcoreControlRecordExpirySpecification> =
  s.enumOf<ActionBedrockAgentcoreControlRecordExpirySpecification>(
    ActionBedrockAgentcoreControlRecordExpirySpecification,
  );
