import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the consent portal. */
export const StatusAmazonBedrockIdentitiesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusAmazonBedrockIdentitiesApi =
  | (typeof StatusAmazonBedrockIdentitiesApi)[keyof typeof StatusAmazonBedrockIdentitiesApi]
  | (string & {});

export const statusAmazonBedrockIdentitiesApiSchema: EnumSchema<StatusAmazonBedrockIdentitiesApi> =
  s.enumOf<StatusAmazonBedrockIdentitiesApi>(StatusAmazonBedrockIdentitiesApi);
