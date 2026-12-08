import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

export type BlueprintOptimizationSample = {
  assetS3Object: S3Object;
  groundTruthS3Object: S3Object;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintOptimizationSampleSchema: Schema<BlueprintOptimizationSample> =
  s.object<BlueprintOptimizationSample>(
    {
      assetS3Object: s3ObjectSchema,
      groundTruthS3Object: s3ObjectSchema,
    },
    { additionalProperties: s.json() },
  );
