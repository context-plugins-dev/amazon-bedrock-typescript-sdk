import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentDeleteResourcePolicyResponse = {
  /** The ARN of the knowledge base that the resource policy was removed from. */
  resourceArn: string;
  /** The revision identifier after the resource policy was deleted. */
  revisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentDeleteResourcePolicyResponseSchema: Schema<BedrockAgentDeleteResourcePolicyResponse> =
  s.object<BedrockAgentDeleteResourcePolicyResponse>(
    {
      resourceArn: s.string(),
      revisionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
