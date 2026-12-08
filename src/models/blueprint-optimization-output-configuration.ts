import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ObjectSchema, type S3Object } from "./s3-object.js";

export type BlueprintOptimizationOutputConfiguration = {
  s3Object: S3Object;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blueprintOptimizationOutputConfigurationSchema: Schema<BlueprintOptimizationOutputConfiguration> =
  s.object<BlueprintOptimizationOutputConfiguration>(
    {
      s3Object: s3ObjectSchema,
    },
    { additionalProperties: s.json() },
  );
