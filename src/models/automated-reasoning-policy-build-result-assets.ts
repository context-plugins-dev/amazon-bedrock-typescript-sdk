import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildLogSchema,
  type AutomatedReasoningPolicyBuildLog,
} from "./automated-reasoning-policy-build-log.js";
import {
  automatedReasoningPolicyBuildResultAssetManifestSchema,
  type AutomatedReasoningPolicyBuildResultAssetManifest,
} from "./automated-reasoning-policy-build-result-asset-manifest.js";
import {
  automatedReasoningPolicyDefinitionQualityReportSchema,
  type AutomatedReasoningPolicyDefinitionQualityReport,
} from "./automated-reasoning-policy-definition-quality-report.js";
import {
  automatedReasoningPolicyDefinitionSchema,
  type AutomatedReasoningPolicyDefinition,
} from "./automated-reasoning-policy-definition.js";
import {
  automatedReasoningPolicyFidelityReportSchema,
  type AutomatedReasoningPolicyFidelityReport,
} from "./automated-reasoning-policy-fidelity-report.js";
import {
  automatedReasoningPolicyGeneratedTestCasesSchema,
  type AutomatedReasoningPolicyGeneratedTestCases,
} from "./automated-reasoning-policy-generated-test-cases.js";
import {
  automatedReasoningPolicyScenariosSchema,
  type AutomatedReasoningPolicyScenarios,
} from "./automated-reasoning-policy-scenarios.js";
import {
  automatedReasoningPolicySourceDocumentSchema,
  type AutomatedReasoningPolicySourceDocument,
} from "./automated-reasoning-policy-source-document.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyBuildResultAssets = {
  policyDefinition?: AutomatedReasoningPolicyDefinition;
  qualityReport?: AutomatedReasoningPolicyDefinitionQualityReport;
  buildLog?: AutomatedReasoningPolicyBuildLog;
  generatedTestCases?: AutomatedReasoningPolicyGeneratedTestCases;
  policyScenarios?: AutomatedReasoningPolicyScenarios;
  assetManifest?: AutomatedReasoningPolicyBuildResultAssetManifest;
  document?: AutomatedReasoningPolicySourceDocument;
  fidelityReport?: AutomatedReasoningPolicyFidelityReport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildResultAssetsSchema: Schema<AutomatedReasoningPolicyBuildResultAssets> =
  s.object<AutomatedReasoningPolicyBuildResultAssets>(
    {
      policyDefinition: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionSchema)),
      qualityReport: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionQualityReportSchema)),
      buildLog: s.optional(s.lazy(() => automatedReasoningPolicyBuildLogSchema)),
      generatedTestCases: s.optional(s.lazy(() => automatedReasoningPolicyGeneratedTestCasesSchema)),
      policyScenarios: s.optional(s.lazy(() => automatedReasoningPolicyScenariosSchema)),
      assetManifest: s.optional(s.lazy(() => automatedReasoningPolicyBuildResultAssetManifestSchema)),
      document: s.optional(s.lazy(() => automatedReasoningPolicySourceDocumentSchema)),
      fidelityReport: s.optional(s.lazy(() => automatedReasoningPolicyFidelityReportSchema)),
    },
    { additionalProperties: s.json() },
  );
