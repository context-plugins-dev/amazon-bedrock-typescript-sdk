import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalResultConfluenceLocationSchema,
  type RetrievalResultConfluenceLocation,
} from "./retrieval-result-confluence-location.js";
import {
  retrievalResultCustomDocumentLocationSchema,
  type RetrievalResultCustomDocumentLocation,
} from "./retrieval-result-custom-document-location.js";
import {
  retrievalResultGoogleDriveLocationSchema,
  type RetrievalResultGoogleDriveLocation,
} from "./retrieval-result-google-drive-location.js";
import {
  retrievalResultKendraDocumentLocationSchema,
  type RetrievalResultKendraDocumentLocation,
} from "./retrieval-result-kendra-document-location.js";
import {
  retrievalResultOneDriveLocationSchema,
  type RetrievalResultOneDriveLocation,
} from "./retrieval-result-one-drive-location.js";
import {
  retrievalResultS3LocationSchema,
  type RetrievalResultS3Location,
} from "./retrieval-result-s3-location.js";
import {
  retrievalResultSalesforceLocationSchema,
  type RetrievalResultSalesforceLocation,
} from "./retrieval-result-salesforce-location.js";
import {
  retrievalResultSharePointLocationSchema,
  type RetrievalResultSharePointLocation,
} from "./retrieval-result-share-point-location.js";
import {
  retrievalResultSqlLocationSchema,
  type RetrievalResultSqlLocation,
} from "./retrieval-result-sql-location.js";
import {
  retrievalResultWebLocationSchema,
  type RetrievalResultWebLocation,
} from "./retrieval-result-web-location.js";
import {
  typeRetrievalResultLocationSchema,
  type TypeRetrievalResultLocation,
} from "./type-retrieval-result-location.js";

export type RetrievalResultLocation = {
  /** The type of data source location. */
  type: TypeRetrievalResultLocation;
  s3Location?: RetrievalResultS3Location;
  webLocation?: RetrievalResultWebLocation;
  confluenceLocation?: RetrievalResultConfluenceLocation;
  salesforceLocation?: RetrievalResultSalesforceLocation;
  sharePointLocation?: RetrievalResultSharePointLocation;
  customDocumentLocation?: RetrievalResultCustomDocumentLocation;
  kendraDocumentLocation?: RetrievalResultKendraDocumentLocation;
  sqlLocation?: RetrievalResultSqlLocation;
  oneDriveLocation?: RetrievalResultOneDriveLocation;
  googleDriveLocation?: RetrievalResultGoogleDriveLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultLocationSchema: Schema<RetrievalResultLocation> =
  s.object<RetrievalResultLocation>(
    {
      type: typeRetrievalResultLocationSchema,
      s3Location: s.optional(s.lazy(() => retrievalResultS3LocationSchema)),
      webLocation: s.optional(s.lazy(() => retrievalResultWebLocationSchema)),
      confluenceLocation: s.optional(s.lazy(() => retrievalResultConfluenceLocationSchema)),
      salesforceLocation: s.optional(s.lazy(() => retrievalResultSalesforceLocationSchema)),
      sharePointLocation: s.optional(s.lazy(() => retrievalResultSharePointLocationSchema)),
      customDocumentLocation: s.optional(s.lazy(() => retrievalResultCustomDocumentLocationSchema)),
      kendraDocumentLocation: s.optional(s.lazy(() => retrievalResultKendraDocumentLocationSchema)),
      sqlLocation: s.optional(s.lazy(() => retrievalResultSqlLocationSchema)),
      oneDriveLocation: s.optional(s.lazy(() => retrievalResultOneDriveLocationSchema)),
      googleDriveLocation: s.optional(s.lazy(() => retrievalResultGoogleDriveLocationSchema)),
    },
    { additionalProperties: s.json() },
  );
