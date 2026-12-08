import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Provisioned Throughput. */
export const StatusAmazonBedrockProvisionedModelThroughputApi = {
  Creating: "Creating",
  InService: "InService",
  Updating: "Updating",
  Failed: "Failed",
} as const;
export type StatusAmazonBedrockProvisionedModelThroughputApi =
  | (typeof StatusAmazonBedrockProvisionedModelThroughputApi)[keyof typeof StatusAmazonBedrockProvisionedModelThroughputApi]
  | (string & {});

export const statusAmazonBedrockProvisionedModelThroughputApiSchema: EnumSchema<StatusAmazonBedrockProvisionedModelThroughputApi> =
  s.enumOf<StatusAmazonBedrockProvisionedModelThroughputApi>(
    StatusAmazonBedrockProvisionedModelThroughputApi,
  );
