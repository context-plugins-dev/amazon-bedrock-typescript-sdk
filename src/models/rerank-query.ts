import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rerankTextDocumentSchema, type RerankTextDocument } from "./rerank-text-document.js";

export type RerankQuery = {
  /** The type of the query. @default "TEXT" */
  type?: "TEXT";
  textQuery: RerankTextDocument;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rerankQuerySchema: Schema<RerankQuery> = s.object<RerankQuery>(
  {
    type: s.defaulted(s.literal("TEXT"), "TEXT"),
    textQuery: rerankTextDocumentSchema,
  },
  { additionalProperties: s.json() },
);
