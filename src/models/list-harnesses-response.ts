import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessSummarySchema, type HarnessSummary } from "./harness-summary.js";

export type ListHarnessesResponse = {
  /** The list of harness summaries. */
  harnesses: HarnessSummary[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHarnessesResponseSchema: Schema<ListHarnessesResponse> = s.object<ListHarnessesResponse>(
  {
    harnesses: s.array(s.lazy(() => harnessSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
