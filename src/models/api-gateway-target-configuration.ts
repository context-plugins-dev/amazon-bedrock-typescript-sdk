import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiGatewayToolConfigurationSchema,
  type ApiGatewayToolConfiguration,
} from "./api-gateway-tool-configuration.js";

export type ApiGatewayTargetConfiguration = {
  /** The ID of the API Gateway REST API. */
  restApiId: string;
  /** The ID of the stage of the REST API to add as a target. */
  stage: string;
  apiGatewayToolConfiguration: ApiGatewayToolConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiGatewayTargetConfigurationSchema: Schema<ApiGatewayTargetConfiguration> =
  s.object<ApiGatewayTargetConfiguration>(
    {
      restApiId: s.string(),
      stage: s.string(),
      apiGatewayToolConfiguration: apiGatewayToolConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
