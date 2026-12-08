import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { draftStatusSchema, type DraftStatus } from "./draft-status.js";
import { schemaTypeSchema, type SchemaType } from "./schema-type.js";
import { statusVariantMfzfgpSchema, type StatusVariantMfzfgp } from "./status-variant-mfzfgp.js";

export type DatasetSummary = {
  /** The Amazon Resource Name (ARN) of the dataset. */
  datasetArn: string;
  /** The unique identifier of the dataset. */
  datasetId: string;
  /** The name of the dataset. */
  datasetName: string;
  /** The description of the dataset. */
  description?: string;
  /** The current status of the dataset. */
  status: StatusVariantMfzfgp;
  /** Publish synchronization state. Only authoritative when status is ACTIVE. */
  draftStatus?: DraftStatus;
  /** The schema type of the dataset. */
  schemaType: SchemaType;
  /** The number of examples in the dataset. */
  exampleCount: number;
  /** The timestamp when the dataset was created. */
  createdAt: string;
  /** The timestamp when the dataset was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetSummarySchema: Schema<DatasetSummary> = s.object<DatasetSummary>(
  {
    datasetArn: s.string(),
    datasetId: s.string(),
    datasetName: s.string(),
    description: s.optional(s.string()),
    status: statusVariantMfzfgpSchema,
    draftStatus: s.optional(s.lazy(() => draftStatusSchema)),
    schemaType: schemaTypeSchema,
    exampleCount: s.int(),
    createdAt: s.string(),
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
