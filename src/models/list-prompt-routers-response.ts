import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { promptRouterSummarySchema, type PromptRouterSummary } from "./prompt-router-summary.js";

export type ListPromptRoutersResponse = {
  /** A list of prompt router summaries. */
  promptRouterSummaries?: PromptRouterSummary[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPromptRoutersResponseSchema: Schema<ListPromptRoutersResponse> =
  s.object<ListPromptRoutersResponse>(
    {
      promptRouterSummaries: s.optional(s.array(s.lazy(() => promptRouterSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
