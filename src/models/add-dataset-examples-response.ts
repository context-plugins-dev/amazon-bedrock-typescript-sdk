import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantMfzfgpSchema, type StatusVariantMfzfgp } from "./status-variant-mfzfgp.js";

export type AddDatasetExamplesResponse = {
  /** The Amazon Resource Name (ARN) of the dataset. */
  datasetArn: string;
  /** The unique identifier of the dataset. */
  datasetId: string;
  /** The current status of the dataset. */
  status: StatusVariantMfzfgp;
  /** The number of examples added. */
  addedCount: number;
  /** The timestamp when the examples were added. */
  updatedAt: string;
  /** IDs of all added examples (auto-generated UUIDs). */
  exampleIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addDatasetExamplesResponseSchema: Schema<AddDatasetExamplesResponse> =
  s.object<AddDatasetExamplesResponse>(
    {
      datasetArn: s.string(),
      datasetId: s.string(),
      status: statusVariantMfzfgpSchema,
      addedCount: s.int(),
      updatedAt: s.string(),
      exampleIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
