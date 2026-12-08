import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generatedQuerySchema, type GeneratedQuery } from "./generated-query.js";

export type GenerateQueryResponse = {
  /**
   * A list of objects, each of which defines a generated query that can correspond to the natural
   * language queries.
   */
  queries?: GeneratedQuery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateQueryResponseSchema: Schema<GenerateQueryResponse> = s.object<GenerateQueryResponse>(
  {
    queries: s.optional(s.array(s.lazy(() => generatedQuerySchema))),
  },
  { additionalProperties: s.json() },
);
