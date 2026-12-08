import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelInvocationJobS3OutputDataConfigSchema,
  type ModelInvocationJobS3OutputDataConfig,
} from "./model-invocation-job-s3-output-data-config.js";

/** Exactly one member is set. */
export type ModelInvocationJobOutputDataConfig = {
  s3OutputDataConfig?: ModelInvocationJobS3OutputDataConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInvocationJobOutputDataConfigSchema: Schema<ModelInvocationJobOutputDataConfig> =
  s.object<ModelInvocationJobOutputDataConfig>(
    {
      s3OutputDataConfig: s.optional(s.lazy(() => modelInvocationJobS3OutputDataConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
