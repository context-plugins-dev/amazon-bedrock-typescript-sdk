import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeInterpretersSessionsListRequestSchema,
  type StatusCodeInterpretersSessionsListRequest,
} from "./status-code-interpreters-sessions-list-request.js";

export type CodeInterpretersSessionsListRequest = {
  /**
   * The maximum number of results to return in a single call. The default value is 10. Valid values
   * range from 1 to 100. To retrieve the remaining results, make another call with the returned
   * nextToken value.
   */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results. If not specified, Amazon Bedrock AgentCore
   * returns the first page of results.
   */
  nextToken?: string;
  /**
   * The status of the code interpreter sessions to list. Valid values include ACTIVE, STOPPING, and
   * STOPPED. If not specified, sessions with any status are returned.
   */
  status?: StatusCodeInterpretersSessionsListRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeInterpretersSessionsListRequestSchema: Schema<CodeInterpretersSessionsListRequest> =
  s.object<CodeInterpretersSessionsListRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCodeInterpretersSessionsListRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
