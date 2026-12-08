import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEqualsAmazonBedrockProvisionedModelThroughputApi = {
  Creating: "Creating",
  InService: "InService",
  Updating: "Updating",
  Failed: "Failed",
} as const;
export type StatusEqualsAmazonBedrockProvisionedModelThroughputApi =
  | (typeof StatusEqualsAmazonBedrockProvisionedModelThroughputApi)[keyof typeof StatusEqualsAmazonBedrockProvisionedModelThroughputApi]
  | (string & {});

export const statusEqualsAmazonBedrockProvisionedModelThroughputApiSchema: EnumSchema<StatusEqualsAmazonBedrockProvisionedModelThroughputApi> =
  s.enumOf<StatusEqualsAmazonBedrockProvisionedModelThroughputApi>(
    StatusEqualsAmazonBedrockProvisionedModelThroughputApi,
  );
