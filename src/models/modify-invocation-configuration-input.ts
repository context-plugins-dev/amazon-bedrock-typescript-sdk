import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyInvocationConfigurationInput = {
  /** The updated ARN of the SNS topic for job notifications. */
  topicArn?: string;
  /** The updated S3 bucket name for event payload delivery. */
  payloadDeliveryBucketName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInvocationConfigurationInputSchema: Schema<ModifyInvocationConfigurationInput> =
  s.object<ModifyInvocationConfigurationInput>(
    {
      topicArn: s.optional(s.string()),
      payloadDeliveryBucketName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
