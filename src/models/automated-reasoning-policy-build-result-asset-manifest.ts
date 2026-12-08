import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildResultAssetManifestEntrySchema,
  type AutomatedReasoningPolicyBuildResultAssetManifestEntry,
} from "./automated-reasoning-policy-build-result-asset-manifest-entry.js";

export type AutomatedReasoningPolicyBuildResultAssetManifest = {
  /**
   * The list of asset entries in the manifest, each describing an available artifact that can be
   * retrieved.
   */
  entries: AutomatedReasoningPolicyBuildResultAssetManifestEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildResultAssetManifestSchema: Schema<AutomatedReasoningPolicyBuildResultAssetManifest> =
  s.object<AutomatedReasoningPolicyBuildResultAssetManifest>(
    {
      entries: s.array(s.lazy(() => automatedReasoningPolicyBuildResultAssetManifestEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
