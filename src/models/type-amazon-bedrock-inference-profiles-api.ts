import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the inference profile. The following types are possible: SYSTEM_DEFINED – The
 * inference profile is defined by Amazon Bedrock. You can route inference requests across regions
 * with these inference profiles. APPLICATION – The inference profile was created by a user. This
 * type of inference profile can track metrics and costs when invoking the model in it. The
 * inference profile may route requests to one or multiple regions.
 */
export const TypeAmazonBedrockInferenceProfilesApi = {
  SystemDefined: "SYSTEM_DEFINED",
  Application: "APPLICATION",
} as const;
export type TypeAmazonBedrockInferenceProfilesApi =
  | (typeof TypeAmazonBedrockInferenceProfilesApi)[keyof typeof TypeAmazonBedrockInferenceProfilesApi]
  | (string & {});

export const typeAmazonBedrockInferenceProfilesApiSchema: EnumSchema<TypeAmazonBedrockInferenceProfilesApi> =
  s.enumOf<TypeAmazonBedrockInferenceProfilesApi>(TypeAmazonBedrockInferenceProfilesApi);
