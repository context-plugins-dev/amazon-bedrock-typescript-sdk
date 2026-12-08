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

export type AsyncInvokeSummary = {
  /** The invocation's ARN. */
  invocationArn: string;
  /** The invoked model's ARN. */
  modelArn: string;
  /** The invocation's idempotency token. */
  clientRequestToken?: string;
  /** The invocation's status. */
  status?: StatusAmazonBedrockAsyncInvokeApi;
  /** An error message. */
  failureMessage?: string;
  /** When the invocation was submitted. */
  submitTime: Date;
  /** When the invocation was last modified. */
  lastModifiedTime?: Date;
  /** When the invocation ended. */
  endTime?: Date;
  /** Exactly one member is set. */
  outputDataConfig: AsyncInvokeOutputDataConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asyncInvokeSummarySchema: Schema<AsyncInvokeSummary> = s.object<AsyncInvokeSummary>(
  {
    invocationArn: s.string(),
    modelArn: s.string(),
    clientRequestToken: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonBedrockAsyncInvokeApiSchema)),
    failureMessage: s.optional(s.string()),
    submitTime: s.dateTime(),
    lastModifiedTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    outputDataConfig: asyncInvokeOutputDataConfigSchema,
  },
  { additionalProperties: s.json() },
);
