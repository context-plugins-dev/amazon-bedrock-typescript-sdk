import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryGenerationContextSchema, type QueryGenerationContext } from "./query-generation-context.js";

export type QueryGenerationConfiguration = {
  /** The time after which query generation will time out. */
  executionTimeoutSeconds?: number;
  generationContext?: QueryGenerationContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryGenerationConfigurationSchema: Schema<QueryGenerationConfiguration> =
  s.object<QueryGenerationConfiguration>(
    {
      executionTimeoutSeconds: s.optional(s.int()),
      generationContext: s.optional(s.lazy(() => queryGenerationContextSchema)),
    },
    { additionalProperties: s.json() },
  );
