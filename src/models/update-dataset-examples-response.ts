import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantMfzfgpSchema, type StatusVariantMfzfgp } from "./status-variant-mfzfgp.js";

export type UpdateDatasetExamplesResponse = {
  /** The Amazon Resource Name (ARN) of the dataset. */
  datasetArn: string;
  /** The unique identifier of the dataset. */
  datasetId: string;
  /** The current status of the dataset. */
  status: StatusVariantMfzfgp;
  /** The number of examples updated. */
  updatedCount: number;
  /** The timestamp when the examples were updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDatasetExamplesResponseSchema: Schema<UpdateDatasetExamplesResponse> =
  s.object<UpdateDatasetExamplesResponse>(
    {
      datasetArn: s.string(),
      datasetId: s.string(),
      status: statusVariantMfzfgpSchema,
      updatedCount: s.int(),
      updatedAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
