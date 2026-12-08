import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of data source. */
export const TypeAmazonBedrockDataSourcesApi = {
  S3: "S3",
  Web: "WEB",
  Confluence: "CONFLUENCE",
  Salesforce: "SALESFORCE",
  Sharepoint: "SHAREPOINT",
  Custom: "CUSTOM",
  RedshiftMetadata: "REDSHIFT_METADATA",
  ManagedKnowledgeBaseConnector: "MANAGED_KNOWLEDGE_BASE_CONNECTOR",
} as const;
export type TypeAmazonBedrockDataSourcesApi =
  | (typeof TypeAmazonBedrockDataSourcesApi)[keyof typeof TypeAmazonBedrockDataSourcesApi]
  | (string & {});

export const typeAmazonBedrockDataSourcesApiSchema: EnumSchema<TypeAmazonBedrockDataSourcesApi> =
  s.enumOf<TypeAmazonBedrockDataSourcesApi>(TypeAmazonBedrockDataSourcesApi);
