import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The failure category classification for this signal. */
export const CategoryAmazonBedrockEvaluationsApi = {
  ExecutionErrorCategoryAuthentication: "execution-error-category-authentication",
  ExecutionErrorCategoryResourceNotFound: "execution-error-category-resource-not-found",
  ExecutionErrorCategoryServiceErrors: "execution-error-category-service-errors",
  ExecutionErrorCategoryRateLimiting: "execution-error-category-rate-limiting",
  ExecutionErrorCategoryFormatting: "execution-error-category-formatting",
  ExecutionErrorCategoryTimeout: "execution-error-category-timeout",
  ExecutionErrorCategoryResourceExhaustion: "execution-error-category-resource-exhaustion",
  ExecutionErrorCategoryEnvironment: "execution-error-category-environment",
  ExecutionErrorCategoryToolSchema: "execution-error-category-tool-schema",
  TaskInstructionCategoryNonCompliance: "task-instruction-category-non-compliance",
  TaskInstructionCategoryProblemId: "task-instruction-category-problem-id",
  IncorrectActionsCategoryToolSelection: "incorrect-actions-category-tool-selection",
  IncorrectActionsCategoryPoorInformationRetrieval: "incorrect-actions-category-poor-information-retrieval",
  IncorrectActionsCategoryClarification: "incorrect-actions-category-clarification",
  IncorrectActionsCategoryInappropriateInfoRequest: "incorrect-actions-category-inappropriate-info-request",
  ContextHandlingErrorCategoryContextHandlingFailures:
    "context-handling-error-category-context-handling-failures",
  HallucinationCategoryHallCapabilities: "hallucination-category-hall-capabilities",
  HallucinationCategoryHallMisunderstand: "hallucination-category-hall-misunderstand",
  HallucinationCategoryHallUsage: "hallucination-category-hall-usage",
  HallucinationCategoryHallHistory: "hallucination-category-hall-history",
  HallucinationCategoryHallParams: "hallucination-category-hall-params",
  HallucinationCategoryFabricateToolOutputs: "hallucination-category-fabricate-tool-outputs",
  RepetitiveBehaviorCategoryRepetitionTool: "repetitive-behavior-category-repetition-tool",
  RepetitiveBehaviorCategoryRepetitionInfo: "repetitive-behavior-category-repetition-info",
  RepetitiveBehaviorCategoryStepRepetition: "repetitive-behavior-category-step-repetition",
  OrchestrationRelatedErrorsCategoryReasoningMismatch:
    "orchestration-related-errors-category-reasoning-mismatch",
  OrchestrationRelatedErrorsCategoryGoalDeviation: "orchestration-related-errors-category-goal-deviation",
  OrchestrationRelatedErrorsCategoryPrematureTermination:
    "orchestration-related-errors-category-premature-termination",
  OrchestrationRelatedErrorsCategoryUnawareTermination:
    "orchestration-related-errors-category-unaware-termination",
  LlmOutputCategoryNonsensical: "llm-output-category-nonsensical",
  ConfigurationMismatchCategoryToolDefinition: "configuration-mismatch-category-tool-definition",
  CodingUseCaseSpecificFailureTypesCategoryEdgeCaseOversights:
    "coding-use-case-specific-failure-types-category-edge-case-oversights",
  CodingUseCaseSpecificFailureTypesCategoryDependencyIssues:
    "coding-use-case-specific-failure-types-category-dependency-issues",
  Other: "other",
} as const;
export type CategoryAmazonBedrockEvaluationsApi =
  | (typeof CategoryAmazonBedrockEvaluationsApi)[keyof typeof CategoryAmazonBedrockEvaluationsApi]
  | (string & {});

export const categoryAmazonBedrockEvaluationsApiSchema: EnumSchema<CategoryAmazonBedrockEvaluationsApi> =
  s.enumOf<CategoryAmazonBedrockEvaluationsApi>(CategoryAmazonBedrockEvaluationsApi);
