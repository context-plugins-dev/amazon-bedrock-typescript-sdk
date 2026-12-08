import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockModelCustomizationApiSchema,
  type StatusAmazonBedrockModelCustomizationApi,
} from "./status-amazon-bedrock-model-customization-api.js";

export type CustomModelDeploymentSummary = {
  /** The Amazon Resource Name (ARN) of the custom model deployment. */
  customModelDeploymentArn: string;
  /** The name of the custom model deployment. */
  customModelDeploymentName: string;
  /** The Amazon Resource Name (ARN) of the custom model associated with this deployment. */
  modelArn: string;
  /** The date and time when the custom model deployment was created. */
  createdAt: Date;
  /**
   * The status of the custom model deployment. Possible values are CREATING, ACTIVE, and FAILED.
   */
  status: StatusAmazonBedrockModelCustomizationApi;
  /** The date and time when the custom model deployment was last modified. */
  lastUpdatedAt?: Date;
  /**
   * If the deployment status is FAILED, this field contains a message describing the failure
   * reason.
   */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customModelDeploymentSummarySchema: Schema<CustomModelDeploymentSummary> =
  s.object<CustomModelDeploymentSummary>(
    {
      customModelDeploymentArn: s.string(),
      customModelDeploymentName: s.string(),
      modelArn: s.string(),
      createdAt: s.dateTime(),
      status: statusAmazonBedrockModelCustomizationApiSchema,
      lastUpdatedAt: s.optional(s.dateTime()),
      failureMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
