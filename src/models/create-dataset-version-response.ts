import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCreateDatasetVersionResponseSchema,
  type StatusCreateDatasetVersionResponse,
} from "./status-create-dataset-version-response.js";

export type CreateDatasetVersionResponse = {
  /** The Amazon Resource Name (ARN) of the dataset. */
  datasetArn: string;
  /** The unique identifier of the dataset. */
  datasetId: string;
  /**
   * Always UPDATING immediately after this call. Poll GetDataset until status transitions to ACTIVE
   * or UPDATE_FAILED.
   */
  status: StatusCreateDatasetVersionResponse;
  /** The version number being created. */
  datasetVersion: string;
  /** The timestamp when the version creation was initiated. */
  createdAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDatasetVersionResponseSchema: Schema<CreateDatasetVersionResponse> =
  s.object<CreateDatasetVersionResponse>(
    {
      datasetArn: s.string(),
      datasetId: s.string(),
      status: statusCreateDatasetVersionResponseSchema,
      datasetVersion: s.string(),
      createdAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
