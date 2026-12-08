import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelInvocationJobS3InputDataConfigSchema,
  type ModelInvocationJobS3InputDataConfig,
} from "./model-invocation-job-s3-input-data-config.js";

/** Exactly one member is set. */
export type ModelInvocationJobInputDataConfig = {
  s3InputDataConfig?: ModelInvocationJobS3InputDataConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInvocationJobInputDataConfigSchema: Schema<ModelInvocationJobInputDataConfig> =
  s.object<ModelInvocationJobInputDataConfig>(
    {
      s3InputDataConfig: s.optional(s.lazy(() => modelInvocationJobS3InputDataConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
