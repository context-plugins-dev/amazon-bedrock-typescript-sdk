import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets = {
  BuildLog: "BUILD_LOG",
  QualityReport: "QUALITY_REPORT",
  PolicyDefinition: "POLICY_DEFINITION",
  GeneratedTestCases: "GENERATED_TEST_CASES",
  PolicyScenarios: "POLICY_SCENARIOS",
  FidelityReport: "FIDELITY_REPORT",
  AssetManifest: "ASSET_MANIFEST",
  SourceDocument: "SOURCE_DOCUMENT",
} as const;
export type AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets =
  | (typeof AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets)[keyof typeof AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets]
  | (string & {});

export const assetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssetsSchema: EnumSchema<AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets> =
  s.enumOf<AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets>(
    AssetTypeGetAutomatedReasoningPolicyBuildWorkflowResultAssets,
  );
