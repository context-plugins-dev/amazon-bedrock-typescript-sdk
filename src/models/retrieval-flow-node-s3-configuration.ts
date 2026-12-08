import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalFlowNodeS3Configuration = {
  /** The name of the Amazon S3 bucket from which to retrieve data. */
  bucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalFlowNodeS3ConfigurationSchema: Schema<RetrievalFlowNodeS3Configuration> =
  s.object<RetrievalFlowNodeS3Configuration>(
    {
      bucketName: s.string(),
    },
    { additionalProperties: s.json() },
  );
