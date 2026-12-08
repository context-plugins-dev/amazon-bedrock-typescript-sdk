import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockBrowsersApiSchema,
  type StatusAmazonBedrockBrowsersApi,
} from "./status-amazon-bedrock-browsers-api.js";

export type BrowserSummary = {
  /** The unique identifier of the browser. */
  browserId: string;
  /** The Amazon Resource Name (ARN) of the browser. */
  browserArn: string;
  /** The name of the browser. */
  name?: string;
  /** The description of the browser. */
  description?: string;
  /** The current status of the browser. */
  status: StatusAmazonBedrockBrowsersApi;
  /** The timestamp when the browser was created. */
  createdAt: Date;
  /** The timestamp when the browser was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserSummarySchema: Schema<BrowserSummary> = s.object<BrowserSummary>(
  {
    browserId: s.string(),
    browserArn: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: statusAmazonBedrockBrowsersApiSchema,
    createdAt: s.dateTime(),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
