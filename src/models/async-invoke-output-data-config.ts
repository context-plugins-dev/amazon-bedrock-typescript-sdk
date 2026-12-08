import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  asyncInvokeS3OutputDataConfigSchema,
  type AsyncInvokeS3OutputDataConfig,
} from "./async-invoke-s3-output-data-config.js";

/** Exactly one member is set. */
export type AsyncInvokeOutputDataConfig = {
  s3OutputDataConfig?: AsyncInvokeS3OutputDataConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asyncInvokeOutputDataConfigSchema: Schema<AsyncInvokeOutputDataConfig> =
  s.object<AsyncInvokeOutputDataConfig>(
    {
      s3OutputDataConfig: s.optional(s.lazy(() => asyncInvokeS3OutputDataConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
