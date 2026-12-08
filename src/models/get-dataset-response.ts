import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  draftStatusGetDatasetResponseSchema,
  type DraftStatusGetDatasetResponse,
} from "./draft-status-get-dataset-response.js";
import {
  schemaTypeGetDatasetResponseSchema,
  type SchemaTypeGetDatasetResponse,
} from "./schema-type-get-dataset-response.js";
import { statusVariantMfzfgpSchema, type StatusVariantMfzfgp } from "./status-variant-mfzfgp.js";

export type GetDatasetResponse = {
  /** The Amazon Resource Name (ARN) of the dataset. */
  datasetArn: string;
  /** The unique identifier of the dataset. */
  datasetId: string;
  /** The resolved version: "DRAFT" (default) or the requested version number. */
  datasetVersion: string;
  /** The name of the dataset. */
  datasetName: string;
  /** The description of the dataset. */
  description?: string;
  /** The current status of the dataset. */
  status: StatusVariantMfzfgp;
  /**
   * Publish synchronization state. Only authoritative when status is ACTIVE. MODIFIED indicates
   * DRAFT has unpublished changes. UNMODIFIED indicates DRAFT matches the latest published version.
   */
  draftStatus?: DraftStatusGetDatasetResponse;
  /**
   * Populated when status is CREATE_FAILED, UPDATE_FAILED, or DELETE_FAILED. Describes the reason
   * for the failure.
   */
  failureReason?: string;
  /** The schema type declared at create time. Immutable after creation. */
  schemaType: SchemaTypeGetDatasetResponse;
  /** KMS key ARN used for server-side encryption on service Amazon S3 writes, if configured. */
  kmsKeyArn?: string;
  /** The number of examples in the DRAFT. */
  exampleCount: number;
  /**
   * Presigned Amazon S3 URL to download the consolidated dataset file for the resolved version.
   * Expires after 5 minutes. Omitted if the file does not yet exist.
   */
  downloadUrl?: string;
  /** Expiry timestamp for the download URL. */
  downloadUrlExpiresAt?: string;
  /** The timestamp when the dataset was created. */
  createdAt: string;
  /** The timestamp when the dataset was last updated. */
  updatedAt: string;
  /** The tags associated with the dataset. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDatasetResponseSchema: Schema<GetDatasetResponse> = s.object<GetDatasetResponse>(
  {
    datasetArn: s.string(),
    datasetId: s.string(),
    datasetVersion: s.string(),
    datasetName: s.string(),
    description: s.optional(s.string()),
    status: statusVariantMfzfgpSchema,
    draftStatus: s.optional(s.lazy(() => draftStatusGetDatasetResponseSchema)),
    failureReason: s.optional(s.string()),
    schemaType: schemaTypeGetDatasetResponseSchema,
    kmsKeyArn: s.optional(s.string()),
    exampleCount: s.int(),
    downloadUrl: s.optional(s.string()),
    downloadUrlExpiresAt: s.optional(s.string()),
    createdAt: s.string(),
    updatedAt: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
