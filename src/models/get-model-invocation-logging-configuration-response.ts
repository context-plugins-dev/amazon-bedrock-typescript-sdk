import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingConfigSchema, type LoggingConfig } from "./logging-config.js";

export type GetModelInvocationLoggingConfigurationResponse = {
  loggingConfig?: LoggingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getModelInvocationLoggingConfigurationResponseSchema: Schema<GetModelInvocationLoggingConfigurationResponse> =
  s.object<GetModelInvocationLoggingConfigurationResponse>(
    {
      loggingConfig: s.optional(s.lazy(() => loggingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
