import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpApiSchemaConfigurationSchema,
  type HttpApiSchemaConfiguration,
} from "./http-api-schema-configuration.js";

export type RuntimeTargetConfiguration = {
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime to route requests to. */
  arn: string;
  /**
   * The qualifier for the agent runtime, used to target a specific endpoint version. If not
   * specified, the default endpoint is used.
   */
  qualifier?: string;
  schema?: HttpApiSchemaConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeTargetConfigurationSchema: Schema<RuntimeTargetConfiguration> =
  s.object<RuntimeTargetConfiguration>(
    {
      arn: s.string(),
      qualifier: s.optional(s.string()),
      schema: s.optional(s.lazy(() => httpApiSchemaConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
