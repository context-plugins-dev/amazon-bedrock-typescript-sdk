import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCustomModelDeploymentResponse = {
  /** ARN of the custom model deployment being updated. */
  customModelDeploymentArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCustomModelDeploymentResponseSchema: Schema<UpdateCustomModelDeploymentResponse> =
  s.object<UpdateCustomModelDeploymentResponse>(
    {
      customModelDeploymentArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
