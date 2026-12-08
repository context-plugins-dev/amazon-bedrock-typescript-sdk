import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the browser profile. Possible values include READY, SAVING, DELETING, and
 * DELETED.
 */
export const StatusAmazonBedrockBrowserProfilesApi = {
  Ready: "READY",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Saving: "SAVING",
} as const;
export type StatusAmazonBedrockBrowserProfilesApi =
  | (typeof StatusAmazonBedrockBrowserProfilesApi)[keyof typeof StatusAmazonBedrockBrowserProfilesApi]
  | (string & {});

export const statusAmazonBedrockBrowserProfilesApiSchema: EnumSchema<StatusAmazonBedrockBrowserProfilesApi> =
  s.enumOf<StatusAmazonBedrockBrowserProfilesApi>(StatusAmazonBedrockBrowserProfilesApi);
