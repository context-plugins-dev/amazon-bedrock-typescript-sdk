import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose CUSTOM to provide your own Bedrock embedding model ARN. Choose MANAGED to use a
 * service-managed embedding model.
 */
export const EmbeddingModelType = {
  Custom: "CUSTOM",
  Managed: "MANAGED",
} as const;
export type EmbeddingModelType = (typeof EmbeddingModelType)[keyof typeof EmbeddingModelType] | (string & {});

export const embeddingModelTypeSchema: EnumSchema<EmbeddingModelType> =
  s.enumOf<EmbeddingModelType>(EmbeddingModelType);
