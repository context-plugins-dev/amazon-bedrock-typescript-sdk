import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of reranking model to use when reranking results retrieved from the managed search. Use
 * CUSTOM to specify a model, MANAGED to use the service default, or NONE to disable reranking.
 */
export const RerankingModelTypeManagedSearchConfiguration = {
  Custom: "CUSTOM",
  Managed: "MANAGED",
  None: "NONE",
} as const;
export type RerankingModelTypeManagedSearchConfiguration =
  | (typeof RerankingModelTypeManagedSearchConfiguration)[keyof typeof RerankingModelTypeManagedSearchConfiguration]
  | (string & {});

export const rerankingModelTypeManagedSearchConfigurationSchema: EnumSchema<RerankingModelTypeManagedSearchConfiguration> =
  s.enumOf<RerankingModelTypeManagedSearchConfiguration>(RerankingModelTypeManagedSearchConfiguration);
