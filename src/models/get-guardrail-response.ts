import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailAutomatedReasoningPolicySchema,
  type GuardrailAutomatedReasoningPolicy,
} from "./guardrail-automated-reasoning-policy.js";
import { guardrailContentPolicySchema, type GuardrailContentPolicy } from "./guardrail-content-policy.js";
import {
  guardrailContextualGroundingPolicySchema,
  type GuardrailContextualGroundingPolicy,
} from "./guardrail-contextual-grounding-policy.js";
import {
  guardrailCrossRegionDetailsSchema,
  type GuardrailCrossRegionDetails,
} from "./guardrail-cross-region-details.js";
import {
  guardrailSensitiveInformationPolicySchema,
  type GuardrailSensitiveInformationPolicy,
} from "./guardrail-sensitive-information-policy.js";
import { guardrailTopicPolicySchema, type GuardrailTopicPolicy } from "./guardrail-topic-policy.js";
import { guardrailWordPolicySchema, type GuardrailWordPolicy } from "./guardrail-word-policy.js";
import {
  statusAmazonBedrockGuardrailsApiSchema,
  type StatusAmazonBedrockGuardrailsApi,
} from "./status-amazon-bedrock-guardrails-api.js";

export type GetGuardrailResponse = {
  /** The name of the guardrail. */
  name: string;
  /** The description of the guardrail. */
  description?: string;
  /** The unique identifier of the guardrail. */
  guardrailId: string;
  /** The ARN of the guardrail. */
  guardrailArn: string;
  /** The version of the guardrail. */
  version: string;
  /** The status of the guardrail. */
  status: StatusAmazonBedrockGuardrailsApi;
  topicPolicy?: GuardrailTopicPolicy;
  contentPolicy?: GuardrailContentPolicy;
  wordPolicy?: GuardrailWordPolicy;
  sensitiveInformationPolicy?: GuardrailSensitiveInformationPolicy;
  contextualGroundingPolicy?: GuardrailContextualGroundingPolicy;
  automatedReasoningPolicy?: GuardrailAutomatedReasoningPolicy;
  crossRegionDetails?: GuardrailCrossRegionDetails;
  /** The date and time at which the guardrail was created. */
  createdAt: Date;
  /** The date and time at which the guardrail was updated. */
  updatedAt: Date;
  /**
   * Appears if the status is FAILED. A list of reasons for why the guardrail failed to be created,
   * updated, versioned, or deleted.
   */
  statusReasons?: string[];
  /**
   * Appears if the status of the guardrail is FAILED. A list of recommendations to carry out before
   * retrying the request.
   */
  failureRecommendations?: string[];
  /** The message that the guardrail returns when it blocks a prompt. */
  blockedInputMessaging: string;
  /** The message that the guardrail returns when it blocks a model response. */
  blockedOutputsMessaging: string;
  /** The ARN of the KMS key that encrypts the guardrail. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGuardrailResponseSchema: Schema<GetGuardrailResponse> = s.object<GetGuardrailResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    guardrailId: s.string(),
    guardrailArn: s.string(),
    version: s.string(),
    status: statusAmazonBedrockGuardrailsApiSchema,
    topicPolicy: s.optional(s.lazy(() => guardrailTopicPolicySchema)),
    contentPolicy: s.optional(s.lazy(() => guardrailContentPolicySchema)),
    wordPolicy: s.optional(s.lazy(() => guardrailWordPolicySchema)),
    sensitiveInformationPolicy: s.optional(s.lazy(() => guardrailSensitiveInformationPolicySchema)),
    contextualGroundingPolicy: s.optional(s.lazy(() => guardrailContextualGroundingPolicySchema)),
    automatedReasoningPolicy: s.optional(s.lazy(() => guardrailAutomatedReasoningPolicySchema)),
    crossRegionDetails: s.optional(s.lazy(() => guardrailCrossRegionDetailsSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    statusReasons: s.optional(s.array(s.string())),
    failureRecommendations: s.optional(s.array(s.string())),
    blockedInputMessaging: s.string(),
    blockedOutputsMessaging: s.string(),
    kmsKeyArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
