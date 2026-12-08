import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the custom model deployment. Possible values are: CREATING - The deployment is
 * being set up and prepared for inference. ACTIVE - The deployment is ready and available for
 * inference requests. FAILED - The deployment failed to be created or became unavailable.
 */
export const StatusGetCustomModelDeploymentResponse = {
  Creating: "Creating",
  Active: "Active",
  Failed: "Failed",
} as const;
export type StatusGetCustomModelDeploymentResponse =
  | (typeof StatusGetCustomModelDeploymentResponse)[keyof typeof StatusGetCustomModelDeploymentResponse]
  | (string & {});

export const statusGetCustomModelDeploymentResponseSchema: EnumSchema<StatusGetCustomModelDeploymentResponse> =
  s.enumOf<StatusGetCustomModelDeploymentResponse>(StatusGetCustomModelDeploymentResponse);
