import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  asyncInvokeOutputDataConfigSchema,
  type AsyncInvokeOutputDataConfig,
} from "./async-invoke-output-data-config.js";
import {
  statusAmazonBedrockAsyncInvokeApiSchema,
  type StatusAmazonBedrockAsyncInvokeApi,
} from "./status-amazon-bedrock-async-invoke-api.js";

export type GetAsyncInvokeResponse = {
  /** The invocation's ARN. */
  invocationArn: string;
  /** The invocation's model ARN. */
  modelArn: string;
  /** The invocation's idempotency token. */
  clientRequestToken?: string;
  /** The invocation's status. */
  status: StatusAmazonBedrockAsyncInvokeApi;
  /** An error message. */
  failureMessage?: string;
  /** When the invocation request was submitted. */
  submitTime: Date;
  /** The invocation's last modified time. */
  lastModifiedTime?: Date;
  /** When the invocation ended. */
  endTime?: Date;
  /** Exactly one member is set. */
  outputDataConfig: AsyncInvokeOutputDataConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAsyncInvokeResponseSchema: Schema<GetAsyncInvokeResponse> = s.object<GetAsyncInvokeResponse>(
  {
    invocationArn: s.string(),
    modelArn: s.string(),
    clientRequestToken: s.optional(s.string()),
    status: statusAmazonBedrockAsyncInvokeApiSchema,
    failureMessage: s.optional(s.string()),
    submitTime: s.dateTime(),
    lastModifiedTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    outputDataConfig: asyncInvokeOutputDataConfigSchema,
  },
  { additionalProperties: s.json() },
);
