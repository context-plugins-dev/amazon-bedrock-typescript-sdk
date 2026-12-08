import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the evaluator. */
export const StatusAmazonBedrockEvaluatorsApi = {
  Active: "ACTIVE",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
} as const;
export type StatusAmazonBedrockEvaluatorsApi =
  | (typeof StatusAmazonBedrockEvaluatorsApi)[keyof typeof StatusAmazonBedrockEvaluatorsApi]
  | (string & {});

export const statusAmazonBedrockEvaluatorsApiSchema: EnumSchema<StatusAmazonBedrockEvaluatorsApi> =
  s.enumOf<StatusAmazonBedrockEvaluatorsApi>(StatusAmazonBedrockEvaluatorsApi);
