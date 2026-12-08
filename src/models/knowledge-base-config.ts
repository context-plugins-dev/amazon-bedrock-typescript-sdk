import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrieveAndGenerateConfigurationSchema,
  type RetrieveAndGenerateConfiguration,
} from "./retrieve-and-generate-configuration.js";
import { retrieveConfigSchema, type RetrieveConfig } from "./retrieve-config.js";

/** Exactly one member is set. */
export type KnowledgeBaseConfig = {
  retrieveConfig?: RetrieveConfig;
  retrieveAndGenerateConfig?: RetrieveAndGenerateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseConfigSchema: Schema<KnowledgeBaseConfig> = s.object<KnowledgeBaseConfig>(
  {
    retrieveConfig: s.optional(s.lazy(() => retrieveConfigSchema)),
    retrieveAndGenerateConfig: s.optional(s.lazy(() => retrieveAndGenerateConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
