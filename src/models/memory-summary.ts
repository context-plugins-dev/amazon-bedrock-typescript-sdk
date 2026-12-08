import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockMemoriesApiSchema,
  type StatusAmazonBedrockMemoriesApi,
} from "./status-amazon-bedrock-memories-api.js";

export type MemorySummary = {
  /** The Amazon Resource Name (ARN) of the memory. */
  arn?: string;
  /** The unique identifier of the memory. */
  id?: string;
  /** The current status of the memory. */
  status?: StatusAmazonBedrockMemoriesApi;
  /** The timestamp when the memory was created. */
  createdAt: string;
  /** The timestamp when the memory was last updated. */
  updatedAt: string;
  /** ARN of the resource managing this memory (e.g. a harness). Null if not managed. */
  managedByResourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memorySummarySchema: Schema<MemorySummary> = s.object<MemorySummary>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonBedrockMemoriesApiSchema)),
    createdAt: s.string(),
    updatedAt: s.string(),
    managedByResourceArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
