import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessVersionSummarySchema, type HarnessVersionSummary } from "./harness-version-summary.js";

export type ListHarnessVersionsResponse = {
  /** The list of harness version summaries. */
  harnessVersions: HarnessVersionSummary[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHarnessVersionsResponseSchema: Schema<ListHarnessVersionsResponse> =
  s.object<ListHarnessVersionsResponse>(
    {
      harnessVersions: s.array(s.lazy(() => harnessVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
