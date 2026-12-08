import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalFlowNodeS3ConfigurationSchema,
  type RetrievalFlowNodeS3Configuration,
} from "./retrieval-flow-node-s3-configuration.js";

/** Exactly one member is set. */
export type RetrievalFlowNodeServiceConfiguration = {
  s3?: RetrievalFlowNodeS3Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalFlowNodeServiceConfigurationSchema: Schema<RetrievalFlowNodeServiceConfiguration> =
  s.object<RetrievalFlowNodeServiceConfiguration>(
    {
      s3: s.optional(s.lazy(() => retrievalFlowNodeS3ConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
