import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of reranking model to use. CUSTOM uses a specified model, MANAGED uses the service
 * default. If not specified, defaults to MANAGED for managed embedding knowledge bases and NONE for
 * custom embedding knowledge bases.
 */
export const RerankingModelTypeAmazonBedrockOperationsApi = {
  Custom: "CUSTOM",
  Managed: "MANAGED",
  None: "NONE",
} as const;
export type RerankingModelTypeAmazonBedrockOperationsApi =
  | (typeof RerankingModelTypeAmazonBedrockOperationsApi)[keyof typeof RerankingModelTypeAmazonBedrockOperationsApi]
  | (string & {});

export const rerankingModelTypeAmazonBedrockOperationsApiSchema: EnumSchema<RerankingModelTypeAmazonBedrockOperationsApi> =
  s.enumOf<RerankingModelTypeAmazonBedrockOperationsApi>(RerankingModelTypeAmazonBedrockOperationsApi);
