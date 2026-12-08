import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentPutResourcePolicyResponse = {
  /** The ARN of the knowledge base that the resource policy was attached to. */
  resourceArn: string;
  /**
   * The revision identifier of the resource policy. Use this value in the expectedRevisionId field
   * of a subsequent PutResourcePolicy or DeleteResourcePolicy request.
   */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentPutResourcePolicyResponseSchema: Schema<BedrockAgentPutResourcePolicyResponse> =
  s.object<BedrockAgentPutResourcePolicyResponse>(
    {
      resourceArn: s.string(),
      revisionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
