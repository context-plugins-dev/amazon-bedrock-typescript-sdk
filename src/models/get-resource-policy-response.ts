import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyResponse = {
  /** The JSON string representing the Bedrock resource policy. */
  resourcePolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyResponseSchema: Schema<GetResourcePolicyResponse> =
  s.object<GetResourcePolicyResponse>(
    {
      resourcePolicy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
