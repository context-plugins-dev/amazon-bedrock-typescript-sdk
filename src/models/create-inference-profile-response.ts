import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockInferenceProfilesApiSchema,
  type StatusAmazonBedrockInferenceProfilesApi,
} from "./status-amazon-bedrock-inference-profiles-api.js";

export type CreateInferenceProfileResponse = {
  /** The ARN of the inference profile that you created. */
  inferenceProfileArn: string;
  /**
   * The status of the inference profile. ACTIVE means that the inference profile is ready to be
   * used.
   */
  status?: StatusAmazonBedrockInferenceProfilesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInferenceProfileResponseSchema: Schema<CreateInferenceProfileResponse> =
  s.object<CreateInferenceProfileResponse>(
    {
      inferenceProfileArn: s.string(),
      status: s.optional(s.lazy(() => statusAmazonBedrockInferenceProfilesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
