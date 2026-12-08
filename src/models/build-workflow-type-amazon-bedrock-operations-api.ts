import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BuildWorkflowTypeAmazonBedrockOperationsApi = {
  IngestContent: "INGEST_CONTENT",
  RefinePolicy: "REFINE_POLICY",
  ImportPolicy: "IMPORT_POLICY",
  GenerateFidelityReport: "GENERATE_FIDELITY_REPORT",
  GeneratePolicyScenarios: "GENERATE_POLICY_SCENARIOS",
  ResolvePolicyAmbiguities: "RESOLVE_POLICY_AMBIGUITIES",
  IterativelyRefinePolicy: "ITERATIVELY_REFINE_POLICY",
} as const;
export type BuildWorkflowTypeAmazonBedrockOperationsApi =
  | (typeof BuildWorkflowTypeAmazonBedrockOperationsApi)[keyof typeof BuildWorkflowTypeAmazonBedrockOperationsApi]
  | (string & {});

export const buildWorkflowTypeAmazonBedrockOperationsApiSchema: EnumSchema<BuildWorkflowTypeAmazonBedrockOperationsApi> =
  s.enumOf<BuildWorkflowTypeAmazonBedrockOperationsApi>(BuildWorkflowTypeAmazonBedrockOperationsApi);
