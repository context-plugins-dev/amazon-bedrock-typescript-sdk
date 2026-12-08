import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of data source location. */
export const TypeRetrievalResultLocation = {
  S3: "S3",
  Web: "WEB",
  Confluence: "CONFLUENCE",
  Salesforce: "SALESFORCE",
  Sharepoint: "SHAREPOINT",
  Custom: "CUSTOM",
  Kendra: "KENDRA",
  Sql: "SQL",
  Onedrive: "ONEDRIVE",
  Googledrive: "GOOGLEDRIVE",
} as const;
export type TypeRetrievalResultLocation =
  | (typeof TypeRetrievalResultLocation)[keyof typeof TypeRetrievalResultLocation]
  | (string & {});

export const typeRetrievalResultLocationSchema: EnumSchema<TypeRetrievalResultLocation> =
  s.enumOf<TypeRetrievalResultLocation>(TypeRetrievalResultLocation);
