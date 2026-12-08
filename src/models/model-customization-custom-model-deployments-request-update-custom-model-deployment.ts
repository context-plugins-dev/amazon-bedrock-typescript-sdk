import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeployment = {
  /** ARN of the new custom model to deploy. This replaces the currently deployed model. */
  modelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeploymentSchema: Schema<ModelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeployment> =
  s.object<ModelCustomizationCustomModelDeploymentsRequestUpdateCustomModelDeployment>(
    {
      modelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
