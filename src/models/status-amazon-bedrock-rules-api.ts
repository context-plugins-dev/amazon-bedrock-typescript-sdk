import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the rule. */
export const StatusAmazonBedrockRulesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
} as const;
export type StatusAmazonBedrockRulesApi =
  | (typeof StatusAmazonBedrockRulesApi)[keyof typeof StatusAmazonBedrockRulesApi]
  | (string & {});

export const statusAmazonBedrockRulesApiSchema: EnumSchema<StatusAmazonBedrockRulesApi> =
  s.enumOf<StatusAmazonBedrockRulesApi>(StatusAmazonBedrockRulesApi);
