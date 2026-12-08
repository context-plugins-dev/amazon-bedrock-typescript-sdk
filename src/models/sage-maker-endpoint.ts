import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcConfigSchema, type VpcConfig } from "./vpc-config.js";

export type SageMakerEndpoint = {
  /** The number of Amazon EC2 compute instances to deploy for initial endpoint creation. */
  initialInstanceCount: number;
  /** The Amazon EC2 compute instance type to deploy for hosting the model. */
  instanceType: string;
  /**
   * The ARN of the IAM role that Amazon SageMaker can assume to access model artifacts and docker
   * image for deployment on Amazon EC2 compute instances or for batch transform jobs.
   */
  executionRole: string;
  /**
   * The Amazon Web Services KMS key that Amazon SageMaker uses to encrypt data on the storage
   * volume attached to the Amazon EC2 compute instance that hosts the endpoint.
   */
  kmsEncryptionKey?: string;
  vpc?: VpcConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sageMakerEndpointSchema: Schema<SageMakerEndpoint> = s.object<SageMakerEndpoint>(
  {
    initialInstanceCount: s.int(),
    instanceType: s.string(),
    executionRole: s.string(),
    kmsEncryptionKey: s.optional(s.string()),
    vpc: s.optional(s.lazy(() => vpcConfigSchema)),
  },
  { additionalProperties: s.json() },
);
