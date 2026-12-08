import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlContentSchema,
  type BedrockAgentcoreControlContent,
} from "./bedrock-agentcore-control-content.js";
import { resourceSchema, type Resource } from "./resource.js";

export type PolicyEnginesPolicyGenerationsRequest = {
  /** Exactly one member is set. */
  resource: Resource;
  /** Exactly one member is set. */
  content: BedrockAgentcoreControlContent;
  /**
   * A customer-assigned name for the policy generation request. This helps track and identify
   * generation operations, especially when running multiple generations simultaneously.
   */
  name: string;
  /**
   * A unique, case-sensitive identifier to ensure the idempotency of the request. The Amazon Web
   * Services SDK automatically generates this token, so you don't need to provide it in most cases.
   * If you retry a request with the same client token, the service returns the same response
   * without starting a duplicate generation.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyEnginesPolicyGenerationsRequestSchema: Schema<PolicyEnginesPolicyGenerationsRequest> =
  s.object<PolicyEnginesPolicyGenerationsRequest>(
    {
      resource: resourceSchema,
      content: bedrockAgentcoreControlContentSchema,
      name: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
