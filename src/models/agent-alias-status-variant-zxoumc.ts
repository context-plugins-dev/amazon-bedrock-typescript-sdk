import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the alias. */
export const AgentAliasStatusVariantZxoumc = {
  Creating: "CREATING",
  Prepared: "PREPARED",
  Failed: "FAILED",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Dissociated: "DISSOCIATED",
} as const;
export type AgentAliasStatusVariantZxoumc =
  | (typeof AgentAliasStatusVariantZxoumc)[keyof typeof AgentAliasStatusVariantZxoumc]
  | (string & {});

export const agentAliasStatusVariantZxoumcSchema: EnumSchema<AgentAliasStatusVariantZxoumc> =
  s.enumOf<AgentAliasStatusVariantZxoumc>(AgentAliasStatusVariantZxoumc);
