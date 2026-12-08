import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memorySchema, type Memory } from "./memory.js";

export type GetAgentMemoryResponse = {
  /**
   * If the total number of results is greater than the maxItems value provided in the request, use
   * this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Contains details of the sessions stored in the memory */
  memoryContents?: Memory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentMemoryResponseSchema: Schema<GetAgentMemoryResponse> = s.object<GetAgentMemoryResponse>(
  {
    nextToken: s.optional(s.string()),
    memoryContents: s.optional(s.array(s.lazy(() => memorySchema))),
  },
  { additionalProperties: s.json() },
);
