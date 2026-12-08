import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of data source that is connected to the knowledge base to which to ingest this document.
 */
export const DataSourceTypeDocumentContent = {
  Custom: "CUSTOM",
  S3: "S3",
} as const;
export type DataSourceTypeDocumentContent =
  | (typeof DataSourceTypeDocumentContent)[keyof typeof DataSourceTypeDocumentContent]
  | (string & {});

export const dataSourceTypeDocumentContentSchema: EnumSchema<DataSourceTypeDocumentContent> =
  s.enumOf<DataSourceTypeDocumentContent>(DataSourceTypeDocumentContent);
