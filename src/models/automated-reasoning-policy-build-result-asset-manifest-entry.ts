import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetTypeSchema, type AssetType } from "./asset-type.js";

export type AutomatedReasoningPolicyBuildResultAssetManifestEntry = {
  /**
   * The type of asset (e.g., BUILD_LOG, QUALITY_REPORT, POLICY_DEFINITION, GENERATED_TEST_CASES,
   * POLICY_SCENARIOS, FIDELITY_REPORT, ASSET_MANIFEST, SOURCE_DOCUMENT).
   */
  assetType: AssetType;
  /**
   * A human-readable name for the asset, if applicable. This helps identify specific documents or
   * reports within the workflow results.
   */
  assetName?: string;
  /**
   * A unique identifier for the asset, if applicable. Use this ID when requesting specific assets
   * through the API.
   */
  assetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildResultAssetManifestEntrySchema: Schema<AutomatedReasoningPolicyBuildResultAssetManifestEntry> =
  s.object<AutomatedReasoningPolicyBuildResultAssetManifestEntry>(
    {
      assetType: assetTypeSchema,
      assetName: s.optional(s.string()),
      assetId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
