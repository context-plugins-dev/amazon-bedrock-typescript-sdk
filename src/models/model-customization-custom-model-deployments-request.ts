import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ModelCustomizationCustomModelDeploymentsRequest = {
  /**
   * The name for the custom model deployment. The name must be unique within your Amazon Web
   * Services account and Region.
   */
  modelDeploymentName: string;
  /**
   * The Amazon Resource Name (ARN) of the custom model to deploy for on-demand inference. The
   * custom model must be in the Active state.
   */
  modelArn: string;
  /** A description for the custom model deployment to help you identify its purpose. */
  description?: string;
  /**
   * Tags to assign to the custom model deployment. You can use tags to organize and track your
   * Amazon Web Services resources for cost allocation and management purposes.
   */
  tags?: Tag[];
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelCustomizationCustomModelDeploymentsRequestSchema: Schema<ModelCustomizationCustomModelDeploymentsRequest> =
  s.object<ModelCustomizationCustomModelDeploymentsRequest>(
    {
      modelDeploymentName: s.string(),
      modelArn: s.string(),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientRequestToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
