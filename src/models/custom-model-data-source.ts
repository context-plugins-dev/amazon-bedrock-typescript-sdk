import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelPackageArnDataSourceSchema,
  type ModelPackageArnDataSource,
} from "./model-package-arn-data-source.js";

/** Exactly one member is set. */
export type CustomModelDataSource = {
  modelPackageArnDataSource?: ModelPackageArnDataSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customModelDataSourceSchema: Schema<CustomModelDataSource> = s.object<CustomModelDataSource>(
  {
    modelPackageArnDataSource: s.optional(s.lazy(() => modelPackageArnDataSourceSchema)),
  },
  { additionalProperties: s.json() },
);
