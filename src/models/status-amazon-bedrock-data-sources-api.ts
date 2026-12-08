import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the data source. The following statuses are possible: Available – The data source
 * has been created and is ready for ingestion into the knowledge base. Deleting – The data source
 * is being deleted.
 */
export const StatusAmazonBedrockDataSourcesApi = {
  Available: "AVAILABLE",
  Deleting: "DELETING",
  DeleteUnsuccessful: "DELETE_UNSUCCESSFUL",
  Creating: "CREATING",
  Updating: "UPDATING",
  Failed: "FAILED",
} as const;
export type StatusAmazonBedrockDataSourcesApi =
  | (typeof StatusAmazonBedrockDataSourcesApi)[keyof typeof StatusAmazonBedrockDataSourcesApi]
  | (string & {});

export const statusAmazonBedrockDataSourcesApiSchema: EnumSchema<StatusAmazonBedrockDataSourcesApi> =
  s.enumOf<StatusAmazonBedrockDataSourcesApi>(StatusAmazonBedrockDataSourcesApi);
