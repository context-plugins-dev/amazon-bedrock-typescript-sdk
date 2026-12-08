import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AutomatedReasoningPoliciesVersionsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error.
   */
  clientRequestToken?: string;
  /**
   * The hash of the current policy definition used as a concurrency token to ensure the policy
   * hasn't been modified since you last retrieved it.
   */
  lastUpdatedDefinitionHash: string;
  /** A list of tags to associate with the policy version. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPoliciesVersionsRequestSchema: Schema<AutomatedReasoningPoliciesVersionsRequest> =
  s.object<AutomatedReasoningPoliciesVersionsRequest>(
    {
      clientRequestToken: s.optional(s.string()),
      lastUpdatedDefinitionHash: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
