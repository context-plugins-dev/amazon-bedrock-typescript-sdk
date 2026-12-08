import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptRouterTargetModelSchema, type PromptRouterTargetModel } from "./prompt-router-target-model.js";
import { routingCriteriaSchema, type RoutingCriteria } from "./routing-criteria.js";
import {
  typeAmazonBedrockPromptRoutersApiSchema,
  type TypeAmazonBedrockPromptRoutersApi,
} from "./type-amazon-bedrock-prompt-routers-api.js";

export type GetPromptRouterResponse = {
  /** The router's name. */
  promptRouterName: string;
  routingCriteria: RoutingCriteria;
  /** The router's description. */
  description?: string;
  /** When the router was created. */
  createdAt?: Date;
  /** When the router was updated. */
  updatedAt?: Date;
  /** The prompt router's ARN */
  promptRouterArn: string;
  /** The router's models. */
  models: PromptRouterTargetModel[];
  fallbackModel: PromptRouterTargetModel;
  /** The router's status. @default "AVAILABLE" */
  status?: "AVAILABLE";
  /** The router's type. */
  type: TypeAmazonBedrockPromptRoutersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPromptRouterResponseSchema: Schema<GetPromptRouterResponse> =
  s.object<GetPromptRouterResponse>(
    {
      promptRouterName: s.string(),
      routingCriteria: routingCriteriaSchema,
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      promptRouterArn: s.string(),
      models: s.array(s.lazy(() => promptRouterTargetModelSchema)),
      fallbackModel: promptRouterTargetModelSchema,
      status: s.defaulted(s.literal("AVAILABLE"), "AVAILABLE"),
      type: typeAmazonBedrockPromptRoutersApiSchema,
    },
    { additionalProperties: s.json() },
  );
