import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customModelDeploymentUpdateDetailsSchema,
  type CustomModelDeploymentUpdateDetails,
} from "./custom-model-deployment-update-details.js";
import {
  statusGetCustomModelDeploymentResponseSchema,
  type StatusGetCustomModelDeploymentResponse,
} from "./status-get-custom-model-deployment-response.js";

export type GetCustomModelDeploymentResponse = {
  /** The Amazon Resource Name (ARN) of the custom model deployment. */
  customModelDeploymentArn: string;
  /** The name of the custom model deployment. */
  modelDeploymentName: string;
  /** The Amazon Resource Name (ARN) of the custom model associated with this deployment. */
  modelArn: string;
  /** The date and time when the custom model deployment was created. */
  createdAt: Date;
  /**
   * The status of the custom model deployment. Possible values are: CREATING - The deployment is
   * being set up and prepared for inference. ACTIVE - The deployment is ready and available for
   * inference requests. FAILED - The deployment failed to be created or became unavailable.
   */
  status: StatusGetCustomModelDeploymentResponse;
  /** The description of the custom model deployment. */
  description?: string;
  updateDetails?: CustomModelDeploymentUpdateDetails;
  /**
   * If the deployment status is FAILED, this field contains a message describing the failure
   * reason.
   */
  failureMessage?: string;
  /** The date and time when the custom model deployment was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomModelDeploymentResponseSchema: Schema<GetCustomModelDeploymentResponse> =
  s.object<GetCustomModelDeploymentResponse>(
    {
      customModelDeploymentArn: s.string(),
      modelDeploymentName: s.string(),
      modelArn: s.string(),
      createdAt: s.dateTime(),
      status: statusGetCustomModelDeploymentResponseSchema,
      description: s.optional(s.string()),
      updateDetails: s.optional(s.lazy(() => customModelDeploymentUpdateDetailsSchema)),
      failureMessage: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
