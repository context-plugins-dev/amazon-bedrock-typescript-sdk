import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of data source connected to the knowledge base that contains the document. */
export const DataSourceTypeAmazonBedrockDocumentsApi = {
  Custom: "CUSTOM",
  S3: "S3",
} as const;
export type DataSourceTypeAmazonBedrockDocumentsApi =
  | (typeof DataSourceTypeAmazonBedrockDocumentsApi)[keyof typeof DataSourceTypeAmazonBedrockDocumentsApi]
  | (string & {});

export const dataSourceTypeAmazonBedrockDocumentsApiSchema: EnumSchema<DataSourceTypeAmazonBedrockDocumentsApi> =
  s.enumOf<DataSourceTypeAmazonBedrockDocumentsApi>(DataSourceTypeAmazonBedrockDocumentsApi);
