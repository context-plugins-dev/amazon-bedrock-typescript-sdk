import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationLogSourceSchema, type InvocationLogSource } from "./invocation-log-source.js";
import { requestMetadataFiltersSchema, type RequestMetadataFilters } from "./request-metadata-filters.js";

export type InvocationLogsConfig = {
  /**
   * Whether to use the model's response for training, or just the prompt. The default value is
   * False.
   */
  usePromptResponse?: boolean;
  /** Exactly one member is set. */
  invocationLogSource: InvocationLogSource;
  /** Exactly one member is set. */
  requestMetadataFilters?: RequestMetadataFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationLogsConfigSchema: Schema<InvocationLogsConfig> = s.object<InvocationLogsConfig>(
  {
    usePromptResponse: s.optional(s.boolean()),
    invocationLogSource: invocationLogSourceSchema,
    requestMetadataFilters: s.optional(s.lazy(() => requestMetadataFiltersSchema)),
  },
  { additionalProperties: s.json() },
);
