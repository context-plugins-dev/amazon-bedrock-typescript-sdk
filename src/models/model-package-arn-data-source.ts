import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelPackageArnDataSource = {
  /**
   * The Amazon Resource Name (ARN) of the SageMaker AI model package. The ARN must be for a model
   * package of restricted type. To use a model package ARN, you must have the
   * sagemaker:DescribeModelPackage and sagemaker:AccessModelPackageData permissions on the model
   * package resource.
   */
  modelPackageArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelPackageArnDataSourceSchema: Schema<ModelPackageArnDataSource> =
  s.object<ModelPackageArnDataSource>(
    {
      modelPackageArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
