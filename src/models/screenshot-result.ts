import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockSessionsApiSchema,
  type StatusAmazonBedrockSessionsApi,
} from "./status-amazon-bedrock-sessions-api.js";

export type ScreenshotResult = {
  /** The status of the action execution. */
  status: StatusAmazonBedrockSessionsApi;
  /** The error message. Present only when the action failed. */
  error?: string;
  /** The base64-encoded image data. Present only when the action succeeded. */
  data?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const screenshotResultSchema: Schema<ScreenshotResult> = s.object<ScreenshotResult>(
  {
    status: statusAmazonBedrockSessionsApiSchema,
    error: s.optional(s.string()),
    data: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
