import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInterpreterSessionSummarySchema,
  type CodeInterpreterSessionSummary,
} from "./code-interpreter-session-summary.js";

export type ListCodeInterpreterSessionsResponse = {
  /** The list of code interpreter sessions that match the specified criteria. */
  items: CodeInterpreterSessionSummary[];
  /**
   * The token to use in a subsequent ListCodeInterpreterSessions request to get the next set of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCodeInterpreterSessionsResponseSchema: Schema<ListCodeInterpreterSessionsResponse> =
  s.object<ListCodeInterpreterSessionsResponse>(
    {
      items: s.array(s.lazy(() => codeInterpreterSessionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
