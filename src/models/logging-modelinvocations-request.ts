import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingConfigSchema, type LoggingConfig } from "./logging-config.js";

export type LoggingModelinvocationsRequest = {
  loggingConfig: LoggingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingModelinvocationsRequestSchema: Schema<LoggingModelinvocationsRequest> =
  s.object<LoggingModelinvocationsRequest>(
    {
      loggingConfig: loggingConfigSchema,
    },
    { additionalProperties: s.json() },
  );
