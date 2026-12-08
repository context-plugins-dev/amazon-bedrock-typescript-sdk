import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrieverConfigurationSchema, type RetrieverConfiguration } from "./retriever-configuration.js";

export type AgenticRetriever = {
  /** A description of the retriever's purpose. */
  description?: string;
  /** Exactly one member is set. */
  configuration: RetrieverConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieverSchema: Schema<AgenticRetriever> = s.object<AgenticRetriever>(
  {
    description: s.optional(s.string()),
    configuration: retrieverConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
