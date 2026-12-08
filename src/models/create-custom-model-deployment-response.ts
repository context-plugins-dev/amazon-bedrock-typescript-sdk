import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCustomModelDeploymentResponse = {
  /**
   * The Amazon Resource Name (ARN) of the custom model deployment. Use this ARN as the modelId
   * parameter when invoking the model with the InvokeModel or Converse operations.
   */
  customModelDeploymentArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomModelDeploymentResponseSchema: Schema<CreateCustomModelDeploymentResponse> =
  s.object<CreateCustomModelDeploymentResponse>(
    {
      customModelDeploymentArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
