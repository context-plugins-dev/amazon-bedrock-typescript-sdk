import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StorageFlowNodeS3Configuration = {
  /** The name of the Amazon S3 bucket in which to store the input into the node. */
  bucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageFlowNodeS3ConfigurationSchema: Schema<StorageFlowNodeS3Configuration> =
  s.object<StorageFlowNodeS3Configuration>(
    {
      bucketName: s.string(),
    },
    { additionalProperties: s.json() },
  );
