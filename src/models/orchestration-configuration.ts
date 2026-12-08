import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryTransformationConfigurationSchema,
  type QueryTransformationConfiguration,
} from "./query-transformation-configuration.js";

export type OrchestrationConfiguration = {
  queryTransformationConfiguration: QueryTransformationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orchestrationConfigurationSchema: Schema<OrchestrationConfiguration> =
  s.object<OrchestrationConfiguration>(
    {
      queryTransformationConfiguration: queryTransformationConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
