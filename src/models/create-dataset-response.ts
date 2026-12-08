import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockDatasetsApiSchema,
  type StatusAmazonBedrockDatasetsApi,
} from "./status-amazon-bedrock-datasets-api.js";

export type CreateDatasetResponse = {
  /** The Amazon Resource Name (ARN) of the created dataset. */
  datasetArn: string;
  /** The unique identifier of the created dataset. */
  datasetId: string;
  /**
   * Always CREATING immediately after this call. Poll GetDataset until status transitions to ACTIVE
   * or CREATE_FAILED.
   */
  status: StatusAmazonBedrockDatasetsApi;
  /** The timestamp when the dataset was created. */
  createdAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDatasetResponseSchema: Schema<CreateDatasetResponse> = s.object<CreateDatasetResponse>(
  {
    datasetArn: s.string(),
    datasetId: s.string(),
    status: statusAmazonBedrockDatasetsApiSchema,
    createdAt: s.string(),
  },
  { additionalProperties: s.json() },
);
