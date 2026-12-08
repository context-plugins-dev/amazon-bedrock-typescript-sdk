import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the gateway. */
export const StatusAmazonBedrockGatewaysApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  UpdateUnsuccessful: "UPDATE_UNSUCCESSFUL",
  Deleting: "DELETING",
  Ready: "READY",
  Failed: "FAILED",
} as const;
export type StatusAmazonBedrockGatewaysApi =
  | (typeof StatusAmazonBedrockGatewaysApi)[keyof typeof StatusAmazonBedrockGatewaysApi]
  | (string & {});

export const statusAmazonBedrockGatewaysApiSchema: EnumSchema<StatusAmazonBedrockGatewaysApi> =
  s.enumOf<StatusAmazonBedrockGatewaysApi>(StatusAmazonBedrockGatewaysApi);
