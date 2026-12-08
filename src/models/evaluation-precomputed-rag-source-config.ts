import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationPrecomputedRetrieveAndGenerateSourceConfigSchema,
  type EvaluationPrecomputedRetrieveAndGenerateSourceConfig,
} from "./evaluation-precomputed-retrieve-and-generate-source-config.js";
import {
  evaluationPrecomputedRetrieveSourceConfigSchema,
  type EvaluationPrecomputedRetrieveSourceConfig,
} from "./evaluation-precomputed-retrieve-source-config.js";

/** Exactly one member is set. */
export type EvaluationPrecomputedRagSourceConfig = {
  retrieveSourceConfig?: EvaluationPrecomputedRetrieveSourceConfig;
  retrieveAndGenerateSourceConfig?: EvaluationPrecomputedRetrieveAndGenerateSourceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationPrecomputedRagSourceConfigSchema: Schema<EvaluationPrecomputedRagSourceConfig> =
  s.object<EvaluationPrecomputedRagSourceConfig>(
    {
      retrieveSourceConfig: s.optional(s.lazy(() => evaluationPrecomputedRetrieveSourceConfigSchema)),
      retrieveAndGenerateSourceConfig: s.optional(
        s.lazy(() => evaluationPrecomputedRetrieveAndGenerateSourceConfigSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
