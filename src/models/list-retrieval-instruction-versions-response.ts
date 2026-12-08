import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalInstructionVersionSummarySchema,
  type RetrievalInstructionVersionSummary,
} from "./retrieval-instruction-version-summary.js";

export type ListRetrievalInstructionVersionsResponse = {
  /** The version summaries in this page, newest first. */
  retrievalInstructionVersionSummaries: RetrievalInstructionVersionSummary[];
  /**
   * The pagination token to pass to the next ListRetrievalInstructionVersions call, absent on the
   * last page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRetrievalInstructionVersionsResponseSchema: Schema<ListRetrievalInstructionVersionsResponse> =
  s.object<ListRetrievalInstructionVersionsResponse>(
    {
      retrievalInstructionVersionSummaries: s.array(s.lazy(() => retrievalInstructionVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
