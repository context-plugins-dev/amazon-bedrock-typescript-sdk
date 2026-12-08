import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of asset (e.g., BUILD_LOG, QUALITY_REPORT, POLICY_DEFINITION, GENERATED_TEST_CASES,
 * POLICY_SCENARIOS, FIDELITY_REPORT, ASSET_MANIFEST, SOURCE_DOCUMENT).
 */
export const AssetType = {
  BuildLog: "BUILD_LOG",
  QualityReport: "QUALITY_REPORT",
  PolicyDefinition: "POLICY_DEFINITION",
  GeneratedTestCases: "GENERATED_TEST_CASES",
  PolicyScenarios: "POLICY_SCENARIOS",
  FidelityReport: "FIDELITY_REPORT",
  AssetManifest: "ASSET_MANIFEST",
  SourceDocument: "SOURCE_DOCUMENT",
} as const;
export type AssetType = (typeof AssetType)[keyof typeof AssetType] | (string & {});

export const assetTypeSchema: EnumSchema<AssetType> = s.enumOf<AssetType>(AssetType);
