import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inferenceProfileModelSchema, type InferenceProfileModel } from "./inference-profile-model.js";
import {
  typeAmazonBedrockInferenceProfilesApiSchema,
  type TypeAmazonBedrockInferenceProfilesApi,
} from "./type-amazon-bedrock-inference-profiles-api.js";

export type GetInferenceProfileResponse = {
  /** The name of the inference profile. */
  inferenceProfileName: string;
  /** The description of the inference profile. */
  description?: string;
  /** The time at which the inference profile was created. */
  createdAt?: Date;
  /** The time at which the inference profile was last updated. */
  updatedAt?: Date;
  /** The Amazon Resource Name (ARN) of the inference profile. */
  inferenceProfileArn: string;
  /** A list of information about each model in the inference profile. */
  models: InferenceProfileModel[];
  /** The unique identifier of the inference profile. */
  inferenceProfileId: string;
  /**
   * The status of the inference profile. ACTIVE means that the inference profile is ready to be
   * used.
   *
   * @default "ACTIVE"
   */
  status?: "ACTIVE";
  /**
   * The type of the inference profile. The following types are possible: SYSTEM_DEFINED – The
   * inference profile is defined by Amazon Bedrock. You can route inference requests across regions
   * with these inference profiles. APPLICATION – The inference profile was created by a user. This
   * type of inference profile can track metrics and costs when invoking the model in it. The
   * inference profile may route requests to one or multiple regions.
   */
  type: TypeAmazonBedrockInferenceProfilesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInferenceProfileResponseSchema: Schema<GetInferenceProfileResponse> =
  s.object<GetInferenceProfileResponse>(
    {
      inferenceProfileName: s.string(),
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      inferenceProfileArn: s.string(),
      models: s.array(s.lazy(() => inferenceProfileModelSchema)),
      inferenceProfileId: s.string(),
      status: s.defaulted(s.literal("ACTIVE"), "ACTIVE"),
      type: typeAmazonBedrockInferenceProfilesApiSchema,
    },
    { additionalProperties: s.json() },
  );
