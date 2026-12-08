import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlRegistryRecordSummarySchema,
  type BedrockAgentcoreControlRegistryRecordSummary,
} from "./bedrock-agentcore-control-registry-record-summary.js";

export type ListRegistryRecordsResponse = {
  /**
   * The list of registry record summaries. For details about the fields in each summary, see the
   * RegistryRecordSummary data type.
   */
  registryRecords: BedrockAgentcoreControlRegistryRecordSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRegistryRecordsResponseSchema: Schema<ListRegistryRecordsResponse> =
  s.object<ListRegistryRecordsResponse>(
    {
      registryRecords: s.array(s.lazy(() => bedrockAgentcoreControlRegistryRecordSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
