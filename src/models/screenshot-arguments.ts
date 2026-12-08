import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatAmazonBedrockSessionsApiSchema,
  type FormatAmazonBedrockSessionsApi,
} from "./format-amazon-bedrock-sessions-api.js";

export type ScreenshotArguments = {
  /** The image format for the screenshot. Defaults to PNG. */
  format?: FormatAmazonBedrockSessionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const screenshotArgumentsSchema: Schema<ScreenshotArguments> = s.object<ScreenshotArguments>(
  {
    format: s.optional(s.lazy(() => formatAmazonBedrockSessionsApiSchema)),
  },
  { additionalProperties: s.json() },
);
