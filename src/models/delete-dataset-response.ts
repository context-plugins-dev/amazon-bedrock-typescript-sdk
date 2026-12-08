import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteDatasetResponseSchema,
  type StatusDeleteDatasetResponse,
} from "./status-delete-dataset-response.js";

export type DeleteDatasetResponse = {
  /** The Amazon Resource Name (ARN) of the dataset. */
  datasetArn: string;
  /** The unique identifier of the dataset. */
  datasetId: string;
  /** The current status of the dataset after the delete request. */
  status: StatusDeleteDatasetResponse;
  /** The version that was deleted. */
  datasetVersion: string;
  /** The timestamp when the delete was initiated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDatasetResponseSchema: Schema<DeleteDatasetResponse> = s.object<DeleteDatasetResponse>(
  {
    datasetArn: s.string(),
    datasetId: s.string(),
    status: statusDeleteDatasetResponseSchema,
    datasetVersion: s.string(),
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
