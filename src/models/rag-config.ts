import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationPrecomputedRagSourceConfigSchema,
  type EvaluationPrecomputedRagSourceConfig,
} from "./evaluation-precomputed-rag-source-config.js";
import { knowledgeBaseConfigSchema, type KnowledgeBaseConfig } from "./knowledge-base-config.js";

/** Exactly one member is set. */
export type RagConfig = {
  /** Exactly one member is set. */
  knowledgeBaseConfig?: KnowledgeBaseConfig;
  /** Exactly one member is set. */
  precomputedRagSourceConfig?: EvaluationPrecomputedRagSourceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ragConfigSchema: Schema<RagConfig> = s.object<RagConfig>(
  {
    knowledgeBaseConfig: s.optional(s.lazy(() => knowledgeBaseConfigSchema)),
    precomputedRagSourceConfig: s.optional(s.lazy(() => evaluationPrecomputedRagSourceConfigSchema)),
  },
  { additionalProperties: s.json() },
);
