import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockEndpointsApiSchema,
  type StatusAmazonBedrockEndpointsApi,
} from "./status-amazon-bedrock-endpoints-api.js";

export type HarnessEndpoint = {
  /** The ID of the harness that the endpoint belongs to. */
  harnessId: string;
  /** The name of the harness that the endpoint belongs to. */
  harnessName: string;
  /** The name of the endpoint. */
  endpointName: string;
  /** The ARN of the endpoint. */
  arn: string;
  /** The status of the endpoint. */
  status: StatusAmazonBedrockEndpointsApi;
  /** The timestamp when the endpoint was created. */
  createdAt: Date;
  /** The timestamp when the endpoint was last updated. */
  updatedAt: Date;
  /** The harness version that the endpoint is currently serving. */
  liveVersion?: string;
  /**
   * The harness version that the endpoint points to. While an update is in progress, this can
   * differ from the live version until the endpoint finishes transitioning.
   */
  targetVersion?: string;
  /** The description of the endpoint. */
  description?: string;
  /** The reason the endpoint's last create or update operation failed. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessEndpointSchema: Schema<HarnessEndpoint> = s.object<HarnessEndpoint>(
  {
    harnessId: s.string(),
    harnessName: s.string(),
    endpointName: s.string(),
    arn: s.string(),
    status: statusAmazonBedrockEndpointsApiSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    liveVersion: s.optional(s.string()),
    targetVersion: s.optional(s.string()),
    description: s.optional(s.string()),
    failureReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
