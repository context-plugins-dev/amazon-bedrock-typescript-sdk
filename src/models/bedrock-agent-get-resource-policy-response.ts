import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentGetResourcePolicyResponse = {
  /** The ARN of the knowledge base that the resource policy is associated with. */
  resourceArn: string;
  /** The JSON-formatted resource policy associated with the knowledge base. */
  policy: string;
  /** The revision identifier of the resource policy. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentGetResourcePolicyResponseSchema: Schema<BedrockAgentGetResourcePolicyResponse> =
  s.object<BedrockAgentGetResourcePolicyResponse>(
    {
      resourceArn: s.string(),
      policy: s.string(),
      revisionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
