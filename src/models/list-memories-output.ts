import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memorySummarySchema, type MemorySummary } from "./memory-summary.js";

export type ListMemoriesOutput = {
  /** The list of AgentCore Memory resource summaries. */
  memories: MemorySummary[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMemoriesOutputSchema: Schema<ListMemoriesOutput> = s.object<ListMemoriesOutput>(
  {
    memories: s.array(s.lazy(() => memorySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
