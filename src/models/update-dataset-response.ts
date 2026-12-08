import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDatasetResponse = {
  /** The Amazon Resource Name (ARN) of the updated dataset. */
  datasetArn: string;
  /** The unique identifier of the updated dataset. */
  datasetId: string;
  /** The timestamp when the dataset was updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDatasetResponseSchema: Schema<UpdateDatasetResponse> = s.object<UpdateDatasetResponse>(
  {
    datasetArn: s.string(),
    datasetId: s.string(),
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
