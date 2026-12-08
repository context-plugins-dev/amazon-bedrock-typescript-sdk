import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the browser. */
export const StatusAmazonBedrockBrowsersApi = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusAmazonBedrockBrowsersApi =
  | (typeof StatusAmazonBedrockBrowsersApi)[keyof typeof StatusAmazonBedrockBrowsersApi]
  | (string & {});

export const statusAmazonBedrockBrowsersApiSchema: EnumSchema<StatusAmazonBedrockBrowsersApi> =
  s.enumOf<StatusAmazonBedrockBrowsersApi>(StatusAmazonBedrockBrowsersApi);
