import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockDataAutomationLibrariesApiSchema,
  type StatusAmazonBedrockDataAutomationLibrariesApi,
} from "./status-amazon-bedrock-data-automation-libraries-api.js";

export type UpdateDataAutomationLibraryResponse = {
  libraryArn?: string;
  status?: StatusAmazonBedrockDataAutomationLibrariesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDataAutomationLibraryResponseSchema: Schema<UpdateDataAutomationLibraryResponse> =
  s.object<UpdateDataAutomationLibraryResponse>(
    {
      libraryArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonBedrockDataAutomationLibrariesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
