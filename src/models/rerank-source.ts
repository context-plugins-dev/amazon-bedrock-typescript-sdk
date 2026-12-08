import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rerankDocumentSchema, type RerankDocument } from "./rerank-document.js";

export type RerankSource = {
  /** The type of the source. @default "INLINE" */
  type?: "INLINE";
  inlineDocumentSource: RerankDocument;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankSourceSchema: Schema<RerankSource> = s.object<RerankSource>(
  {
    type: s.defaulted(s.literal("INLINE"), "INLINE"),
    inlineDocumentSource: rerankDocumentSchema,
  },
  { additionalProperties: s.json() },
);
