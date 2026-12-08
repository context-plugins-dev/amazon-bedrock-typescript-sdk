import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterInputSchema, type FilterInput } from "./filter-input.js";

export type MemoriesActorSessionsSessionIdRequest = {
  /**
   * Specifies whether to include event payloads in the response. Set to true to include payloads,
   * or false to exclude them.
   */
  includePayloads?: boolean;
  filter?: FilterInput;
  /** The maximum number of results to return in a single call. The default value is 20. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesActorSessionsSessionIdRequestSchema: Schema<MemoriesActorSessionsSessionIdRequest> =
  s.object<MemoriesActorSessionsSessionIdRequest>(
    {
      includePayloads: s.optional(s.boolean()),
      filter: s.optional(s.lazy(() => filterInputSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
