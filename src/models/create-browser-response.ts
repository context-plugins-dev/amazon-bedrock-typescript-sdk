import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockBrowsersApiSchema,
  type StatusAmazonBedrockBrowsersApi,
} from "./status-amazon-bedrock-browsers-api.js";

export type CreateBrowserResponse = {
  /** The unique identifier of the created browser. */
  browserId: string;
  /** The Amazon Resource Name (ARN) of the created browser. */
  browserArn: string;
  /** The timestamp when the browser was created. */
  createdAt: Date;
  /** The current status of the browser. */
  status: StatusAmazonBedrockBrowsersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBrowserResponseSchema: Schema<CreateBrowserResponse> = s.object<CreateBrowserResponse>(
  {
    browserId: s.string(),
    browserArn: s.string(),
    createdAt: s.dateTime(),
    status: statusAmazonBedrockBrowsersApiSchema,
  },
  { additionalProperties: s.json() },
);
