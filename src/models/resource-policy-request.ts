import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourcePolicyRequest = {
  /** The ARN of the Bedrock resource to which this resource policy applies. */
  resourceArn: string;
  /** The JSON string representing the Bedrock resource policy. */
  resourcePolicy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcePolicyRequestSchema: Schema<ResourcePolicyRequest> = s.object<ResourcePolicyRequest>(
  {
    resourceArn: s.string(),
    resourcePolicy: s.string(),
  },
  { additionalProperties: s.json() },
);
