import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of build workflow being executed (e.g., DOCUMENT_INGESTION, POLICY_REPAIR). */
export const BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse = {
  IngestContent: "INGEST_CONTENT",
  RefinePolicy: "REFINE_POLICY",
  ImportPolicy: "IMPORT_POLICY",
  GenerateFidelityReport: "GENERATE_FIDELITY_REPORT",
  GeneratePolicyScenarios: "GENERATE_POLICY_SCENARIOS",
  ResolvePolicyAmbiguities: "RESOLVE_POLICY_AMBIGUITIES",
  IterativelyRefinePolicy: "ITERATIVELY_REFINE_POLICY",
} as const;
export type BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse =
  | (typeof BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse)[keyof typeof BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse]
  | (string & {});

export const buildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponseSchema: EnumSchema<BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse> =
  s.enumOf<BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse>(
    BuildWorkflowTypeGetAutomatedReasoningPolicyBuildWorkflowResponse,
  );
