import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockConfigurationBundlesApiSchema,
  type StatusAmazonBedrockConfigurationBundlesApi,
} from "./status-amazon-bedrock-configuration-bundles-api.js";

export type DeleteConfigurationBundleResponse = {
  /** The Amazon Resource Name (ARN) of the deleted configuration bundle. */
  bundleArn: string;
  /** The unique identifier of the deleted configuration bundle. */
  bundleId: string;
  /** The status of the configuration bundle deletion operation. */
  status: StatusAmazonBedrockConfigurationBundlesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConfigurationBundleResponseSchema: Schema<DeleteConfigurationBundleResponse> =
  s.object<DeleteConfigurationBundleResponse>(
    {
      bundleArn: s.string(),
      bundleId: s.string(),
      status: statusAmazonBedrockConfigurationBundlesApiSchema,
    },
    { additionalProperties: s.json() },
  );
