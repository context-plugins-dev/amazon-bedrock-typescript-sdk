import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the processing tier type used for serving the request. */
export const ServiceTierAmazonBedrockInferenceApi = {
  Priority: "priority",
  Default: "default",
  Flex: "flex",
  Reserved: "reserved",
} as const;
export type ServiceTierAmazonBedrockInferenceApi =
  | (typeof ServiceTierAmazonBedrockInferenceApi)[keyof typeof ServiceTierAmazonBedrockInferenceApi]
  | (string & {});

export const serviceTierAmazonBedrockInferenceApiSchema: EnumSchema<ServiceTierAmazonBedrockInferenceApi> =
  s.enumOf<ServiceTierAmazonBedrockInferenceApi>(ServiceTierAmazonBedrockInferenceApi);
