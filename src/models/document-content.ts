import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customContentSchema, type CustomContent } from "./custom-content.js";
import {
  dataSourceTypeDocumentContentSchema,
  type DataSourceTypeDocumentContent,
} from "./data-source-type-document-content.js";
import { s3ContentSchema, type S3Content } from "./s3-content.js";

export type DocumentContent = {
  /**
   * The type of data source that is connected to the knowledge base to which to ingest this
   * document.
   */
  dataSourceType: DataSourceTypeDocumentContent;
  custom?: CustomContent;
  s3?: S3Content;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentContentSchema: Schema<DocumentContent> = s.object<DocumentContent>(
  {
    dataSourceType: dataSourceTypeDocumentContentSchema,
    custom: s.optional(s.lazy(() => customContentSchema)),
    s3: s.optional(s.lazy(() => s3ContentSchema)),
  },
  { additionalProperties: s.json() },
);
