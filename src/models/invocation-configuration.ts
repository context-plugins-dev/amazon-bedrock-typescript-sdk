import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvocationConfiguration = {
  /** The ARN of the SNS topic for job notifications. */
  topicArn: string;
  /** The S3 bucket name for event payload delivery. */
  payloadDeliveryBucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationConfigurationSchema: Schema<InvocationConfiguration> =
  s.object<InvocationConfiguration>(
    {
      topicArn: s.string(),
      payloadDeliveryBucketName: s.string(),
    },
    { additionalProperties: s.json() },
  );
