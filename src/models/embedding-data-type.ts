import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type for the vectors when using a model to convert text into vector embeddings. The
 * model must support the specified data type for vector embeddings. Floating-point (float32) is the
 * default data type, and is supported by most models for vector embeddings. See Supported
 * embeddings models for information on the available models and their vector data types.
 */
export const EmbeddingDataType = {
  Float32: "FLOAT32",
  Binary: "BINARY",
} as const;
export type EmbeddingDataType = (typeof EmbeddingDataType)[keyof typeof EmbeddingDataType] | (string & {});

export const embeddingDataTypeSchema: EnumSchema<EmbeddingDataType> =
  s.enumOf<EmbeddingDataType>(EmbeddingDataType);
