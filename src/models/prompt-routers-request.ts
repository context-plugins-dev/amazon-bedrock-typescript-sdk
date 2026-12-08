import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptRouterTargetModelSchema, type PromptRouterTargetModel } from "./prompt-router-target-model.js";
import { routingCriteriaSchema, type RoutingCriteria } from "./routing-criteria.js";
import { tagSchema, type Tag } from "./tag.js";

export type PromptRoutersRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure idempotency of your requests. If
   * not specified, the Amazon Web Services SDK automatically generates one for you.
   */
  clientRequestToken?: string;
  /**
   * The name of the prompt router. The name must be unique within your Amazon Web Services account
   * in the current region.
   */
  promptRouterName: string;
  /**
   * A list of foundation models that the prompt router can route requests to. At least one model
   * must be specified.
   */
  models: PromptRouterTargetModel[];
  /** An optional description of the prompt router to help identify its purpose. */
  description?: string;
  routingCriteria: RoutingCriteria;
  fallbackModel: PromptRouterTargetModel;
  /**
   * An array of key-value pairs to apply to this resource as tags. You can use tags to categorize
   * and manage your Amazon Web Services resources.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptRoutersRequestSchema: Schema<PromptRoutersRequest> = s.object<PromptRoutersRequest>(
  {
    clientRequestToken: s.optional(s.string()),
    promptRouterName: s.string(),
    models: s.array(s.lazy(() => promptRouterTargetModelSchema)),
    description: s.optional(s.string()),
    routingCriteria: routingCriteriaSchema,
    fallbackModel: promptRouterTargetModelSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
